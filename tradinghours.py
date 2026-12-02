"""Trading days and hours of every market (exchange cash hours), time-zone and holiday aware.

A market belongs to one schedule (a time zone + weekly windows + a holiday calendar).  Everything is evaluated against the server's UTC clock,
so a visitor changing the clock of their own computer changes nothing.  Daylight saving comes from the tz database (zoneinfo): a window such as
"09:30-16:00 New York" moves by an hour in UTC when the US changes its clocks, and the US and Europe change on different dates.

HOURS ARE TYPICAL EXCHANGE HOURS WRITTEN FROM GENERAL KNOWLEDGE, NOT IG'S PUBLISHED TIMES - check them before relying on them.
Holidays are modelled for: US (NYSE), CME (metals, energy, grains, US rates), UK (LSE), Germany / Eurex, Euronext, Japan, Hong Kong, Australia and South Africa.
Hong Kong's lunar holidays are only listed for 2026.  Other markets (Switzerland, Sweden, Norway, Spain, Singapore, Taiwan, India, China) are closed at weekends only.

status(epic) -> {'open': bool, 'state': 'TRADEABLE' | 'CLOSED', 'reason': ..., 'next_open': datetime(UTC) | None, 'next_close': ..., 'schedule': key, 'tz': 'America/New_York'}
For testing, the environment variable MOCK_NOW (e.g. 2026-11-28T12:00:00Z) replaces the clock.
"""
import json
import os
import re
import threading
import time as _time
from datetime import date, datetime, time, timedelta, timezone
from zoneinfo import ZoneInfo

HERE = os.path.dirname(os.path.abspath(__file__))
UTC = timezone.utc
MON, TUE, WED, THU, FRI, SAT, SUN = range(7)


def now():
    m = os.environ.get('MOCK_NOW')
    if m:
        return datetime.fromisoformat(m.replace('Z', '+00:00')).astimezone(UTC)
    return datetime.now(UTC)


# ---------------------------------------------------------------------------------------------- holiday calendars
def easter(y):
    a, b, c = y % 19, y // 100, y % 100
    d, e = b // 4, b % 4
    f = (b + 8) // 25
    g = (b - f + 1) // 3
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 22 * l) // 451
    mo, da = divmod(h + l - 7 * m + 114, 31)
    return date(y, mo, da + 1)


def nth(y, month, weekday, n):
    d = date(y, month, 1)
    d += timedelta(days=(weekday - d.weekday()) % 7)
    return d + timedelta(weeks=n - 1)


def last(y, month, weekday):
    d = date(y + (month == 12), month % 12 + 1, 1) - timedelta(days=1)
    return d - timedelta(days=(d.weekday() - weekday) % 7)


def _sat_fri_sun_mon(d):
    """US style observance: Saturday -> Friday, Sunday -> Monday"""
    return d - timedelta(days=1) if d.weekday() == SAT else (d + timedelta(days=1) if d.weekday() == SUN else d)


def _sun_mon(d):
    return d + timedelta(days=1) if d.weekday() == SUN else d


def us_holidays(y):
    h = {}
    ny = date(y, 1, 1)
    if ny.weekday() != SAT:                                                  # New Year's Day on a Saturday: the exchange stays open on the Friday
        h[_sun_mon(ny)] = "New Year's Day"
    h[nth(y, 1, MON, 3)] = 'Martin Luther King Jr. Day'
    h[nth(y, 2, MON, 3)] = "Presidents' Day"
    h[easter(y) - timedelta(days=2)] = 'Good Friday'
    h[last(y, 5, MON)] = 'Memorial Day'
    h[_sat_fri_sun_mon(date(y, 6, 19))] = 'Juneteenth'
    h[_sat_fri_sun_mon(date(y, 7, 4))] = 'Independence Day'
    h[nth(y, 9, MON, 1)] = 'Labor Day'
    h[nth(y, 11, THU, 4)] = 'Thanksgiving Day'
    h[_sat_fri_sun_mon(date(y, 12, 25))] = 'Christmas Day'
    return h


def us_early(y):                                                              # 13:00 New York
    e = {nth(y, 11, THU, 4) + timedelta(days=1): 'day after Thanksgiving'}
    d = date(y, 12, 24)
    if d.weekday() < SAT and d not in us_holidays(y):
        e[d] = 'Christmas Eve'
    return e


def cme_holidays(y):                                                          # full closes
    h = {easter(y) - timedelta(days=2): 'Good Friday'}
    if date(y, 1, 1).weekday() < SAT:
        h[date(y, 1, 1)] = "New Year's Day"
    if date(y, 12, 25).weekday() < SAT:
        h[date(y, 12, 25)] = 'Christmas Day'
    return h


def cme_early(y):                                                             # shortened session (ends 13:00 New York)
    e = {}
    for d, n in us_holidays(y).items():
        if d not in cme_holidays(y):
            e[d] = n
    e[nth(y, 11, THU, 4) + timedelta(days=1)] = 'day after Thanksgiving'
    if date(y, 12, 24).weekday() < SAT:
        e.setdefault(date(y, 12, 24), 'Christmas Eve')
    return e


def uk_holidays(y):
    h = {}
    ny = date(y, 1, 1)
    h[ny + timedelta(days=(2 if ny.weekday() == SAT else 1 if ny.weekday() == SUN else 0))] = "New Year's Day"
    h[easter(y) - timedelta(days=2)] = 'Good Friday'
    h[easter(y) + timedelta(days=1)] = 'Easter Monday'
    h[nth(y, 5, MON, 1)] = 'Early May bank holiday'
    h[last(y, 5, MON)] = 'Spring bank holiday'
    h[last(y, 8, MON)] = 'Summer bank holiday'
    x, b = date(y, 12, 25), date(y, 12, 26)
    if x.weekday() == SAT:
        h[date(y, 12, 27)], h[date(y, 12, 28)] = 'Christmas Day (substitute)', 'Boxing Day (substitute)'
    elif x.weekday() == SUN:
        h[date(y, 12, 27)], h[date(y, 12, 26)] = 'Christmas Day (substitute)', 'Boxing Day'
    else:
        h[x] = 'Christmas Day'
        h[b if b.weekday() < SAT else date(y, 12, 28)] = 'Boxing Day'
    return h


def uk_early(y):                                                              # 12:30 London
    return {d: 'Christmas Eve / New Year\'s Eve' for d in (date(y, 12, 24), date(y, 12, 31)) if d.weekday() < SAT and d not in uk_holidays(y)}


def xetr_holidays(y):                                                         # Xetra / Eurex (also used for Spain and the other euro-area markets)
    h = {date(y, 1, 1): "New Year's Day", easter(y) - timedelta(days=2): 'Good Friday', easter(y) + timedelta(days=1): 'Easter Monday', date(y, 5, 1): 'Labour Day',
         date(y, 12, 24): 'Christmas Eve', date(y, 12, 25): 'Christmas Day', date(y, 12, 26): 'Boxing Day', date(y, 12, 31): "New Year's Eve"}
    return h


def euronext_holidays(y):
    return {date(y, 1, 1): "New Year's Day", easter(y) - timedelta(days=2): 'Good Friday', easter(y) + timedelta(days=1): 'Easter Monday', date(y, 5, 1): 'Labour Day',
            date(y, 12, 25): 'Christmas Day', date(y, 12, 26): 'Boxing Day'}


def euronext_early(y):                                                        # 14:05 Paris
    return {d: 'Christmas Eve / New Year\'s Eve' for d in (date(y, 12, 24), date(y, 12, 31)) if d.weekday() < SAT}


def jp_holidays(y):
    h = {date(y, 1, 1): "New Year's Day", date(y, 1, 2): 'Market holiday', date(y, 1, 3): 'Market holiday', nth(y, 1, MON, 2): 'Coming of Age Day',
         date(y, 2, 11): 'National Foundation Day', date(y, 2, 23): "Emperor's Birthday", date(y, 4, 29): 'Showa Day', date(y, 5, 3): 'Constitution Memorial Day',
         date(y, 5, 4): 'Greenery Day', date(y, 5, 5): "Children's Day", nth(y, 7, MON, 3): 'Marine Day', date(y, 8, 11): 'Mountain Day',
         nth(y, 9, MON, 3): 'Respect for the Aged Day', nth(y, 10, MON, 2): 'Sports Day', date(y, 11, 3): 'Culture Day', date(y, 11, 23): 'Labor Thanksgiving Day',
         date(y, 12, 31): 'Market holiday'}
    k = y - 1980
    h[date(y, 3, int(20.8431 + 0.242194 * k - k // 4))] = 'Vernal Equinox Day'
    h[date(y, 9, int(23.2488 + 0.242194 * k - k // 4))] = 'Autumnal Equinox Day'
    for d in sorted([d for d, n in h.items() if n not in ('Market holiday',) and d.weekday() == SUN]):     # a national holiday on a Sunday moves to the next free day
        s = d + timedelta(days=1)
        while s in h:
            s += timedelta(days=1)
        h[s] = 'Substitute holiday'
    for d in [d + timedelta(days=1) for d in list(h)]:                         # a weekday between two holidays is a holiday too (Silver Week, Golden Week)
        if d not in h and d.weekday() < SAT and (d - timedelta(days=1)) in h and (d + timedelta(days=1)) in h:
            h[d] = "Citizens' Holiday"
    return h


HK_LUNAR = {2026: {date(2026, 2, 17): 'Lunar New Year', date(2026, 2, 18): 'Lunar New Year', date(2026, 2, 19): 'Lunar New Year', date(2026, 5, 25): "Buddha's Birthday (observed)",
                   date(2026, 6, 19): 'Tuen Ng Festival', date(2026, 10, 19): 'Chung Yeung Festival (observed)', date(2026, 4, 7): 'Ching Ming Festival (observed)'}}


def hk_holidays(y):
    h = {easter(y) - timedelta(days=2): 'Good Friday', easter(y) + timedelta(days=1): 'Easter Monday', date(y, 5, 1): 'Labour Day', date(y, 7, 1): 'HKSAR Establishment Day',
         date(y, 10, 1): 'National Day'}
    ny = date(y, 1, 1)
    h[_sun_mon(ny)] = "New Year's Day"
    x = date(y, 12, 25)
    h[x if x.weekday() < SAT else (date(y, 12, 27) if x.weekday() == SAT else date(y, 12, 27))] = 'Christmas Day'
    b = date(y, 12, 26)
    h[b if b.weekday() < SAT else date(y, 12, 28)] = 'Boxing Day'
    h.update(HK_LUNAR.get(y, {}))
    return h


def hk_early(y):                                                              # 12:00 Hong Kong
    e = {d: 'Christmas Eve / New Year\'s Eve' for d in (date(y, 12, 24), date(y, 12, 31)) if d.weekday() < SAT}
    if y == 2026:
        e[date(2026, 2, 16)] = 'Lunar New Year\'s Eve'
    return e


def au_holidays(y):
    h = {easter(y) - timedelta(days=2): 'Good Friday', easter(y) + timedelta(days=1): 'Easter Monday', nth(y, 6, MON, 2): "King's Birthday"}
    for d, n in ((date(y, 1, 1), "New Year's Day"), (date(y, 1, 26), 'Australia Day')):
        h[d + timedelta(days=(2 if d.weekday() == SAT else 1 if d.weekday() == SUN else 0))] = n
    a = date(y, 4, 25)
    if a.weekday() < SAT:
        h[a] = 'ANZAC Day'
    x, b = date(y, 12, 25), date(y, 12, 26)
    if x.weekday() == SAT:
        h[date(y, 12, 27)], h[date(y, 12, 28)] = 'Christmas Day (substitute)', 'Boxing Day (substitute)'
    elif x.weekday() == SUN:
        h[date(y, 12, 27)], h[date(y, 12, 26)] = 'Christmas Day (substitute)', 'Boxing Day'
    else:
        h[x] = 'Christmas Day'
        h[b if b.weekday() < SAT else date(y, 12, 28)] = 'Boxing Day'
    return h


def au_early(y):                                                              # 14:10 Sydney
    return {d: 'Christmas Eve / New Year\'s Eve' for d in (date(y, 12, 24), date(y, 12, 31)) if d.weekday() < SAT}


def za_holidays(y):
    h = {easter(y) - timedelta(days=2): 'Good Friday', easter(y) + timedelta(days=1): 'Family Day'}
    for md, n in (((1, 1), "New Year's Day"), ((3, 21), 'Human Rights Day'), ((4, 27), 'Freedom Day'), ((5, 1), "Workers' Day"), ((6, 16), 'Youth Day'),
                  ((8, 9), "National Women's Day"), ((9, 24), 'Heritage Day'), ((12, 16), 'Day of Reconciliation'), ((12, 25), 'Christmas Day'), ((12, 26), 'Day of Goodwill')):
        d = date(y, *md)
        h[_sun_mon(d)] = n
    return h


def fx_holidays(y):
    return {date(y, 12, 25): 'Christmas Day', date(y, 1, 1): "New Year's Day"}


CALENDARS = {  # name -> (holidays(year), early_closes(year), early-close time in the schedule's own zone)
    'US': (us_holidays, us_early, time(13, 0)), 'CME': (cme_holidays, cme_early, time(13, 0)), 'UK': (uk_holidays, uk_early, time(12, 30)),
    'XETR': (xetr_holidays, None, None), 'EURONEXT': (euronext_holidays, euronext_early, time(14, 5)), 'JP': (jp_holidays, None, None),
    'HK': (hk_holidays, hk_early, time(12, 0)), 'AU': (au_holidays, au_early, time(14, 10)), 'ZA': (za_holidays, None, None), 'FX': (fx_holidays, None, None)}


def _holiday(cal, d):
    if not cal:
        return None
    return CALENDARS[cal][0](d.year).get(d)


def _early(cal, d):
    if not cal or not CALENDARS[cal][1]:
        return None
    return CALENDARS[cal][2] if d in CALENDARS[cal][1](d.year) else None


# ---------------------------------------------------------------------------------------------- schedules
def _t(s):
    h, m = s.split(':')
    return time(int(h), int(m))


class Sched:
    """weekly windows (start_dow, 'HH:MM', end_dow, 'HH:MM') in `tz`.  mode 'session': a holiday closes the session that ENDS on that date (and an early close caps it);
    mode 'blackout': a holiday closes every instant of that local date (continuous markets such as FX)."""

    def __init__(self, key, tz, windows, cal=None, mode='session', label=''):
        self.key, self.tz, self.cal, self.mode, self.label = key, ZoneInfo(tz), cal, mode, label
        self.tzname = tz
        self.windows = [(sd, _t(st), ed, _t(et)) for sd, st, ed, et in windows]

    def _instances(self, d0, d1):
        """[(start_utc, end_utc, session_date)] for windows starting between local dates d0 and d1"""
        out = []
        d = d0
        while d <= d1:
            for sd, st, ed, et in self.windows:
                if d.weekday() != sd:
                    continue
                days = (ed - sd) % 7
                end_d = d + timedelta(days=days)
                if days == 0 and et <= st:
                    end_d += timedelta(days=7)
                s = datetime.combine(d, st, tzinfo=self.tz)
                e = datetime.combine(end_d, et, tzinfo=self.tz)
                out.append((s.astimezone(UTC), e.astimezone(UTC), end_d, s, e))
            d += timedelta(days=1)
        return out

    def intervals(self, d0, d1):
        """open intervals (UTC) after holidays, each with the holiday that cut it (or None)"""
        res = []
        for s, e, sess, sl, el in self._instances(d0, d1):
            if self.mode == 'session':
                if _holiday(self.cal, sess):
                    continue
                cap = _early(self.cal, sess)
                if cap:
                    capped = datetime.combine(sess, cap, tzinfo=self.tz).astimezone(UTC)
                    if capped <= s:
                        continue
                    e = min(e, capped)
                res.append((s, e))
            else:                                                              # blackout: remove whole closed local dates
                spans = [(sl, el)]
                d = sl.date()
                while d <= el.date():
                    if _holiday(self.cal, d):
                        b0, b1 = datetime.combine(d, time(0, 0), tzinfo=self.tz), datetime.combine(d + timedelta(days=1), time(0, 0), tzinfo=self.tz)
                        nxt = []
                        for a, b in spans:
                            if b <= b0 or a >= b1:
                                nxt.append((a, b))
                            else:
                                if a < b0:
                                    nxt.append((a, b0))
                                if b > b1:
                                    nxt.append((b1, b))
                        spans = nxt
                    d += timedelta(days=1)
                res += [(a.astimezone(UTC), b.astimezone(UTC)) for a, b in spans if b > a]
        return sorted(res)

    def status(self, at):
        local = at.astimezone(self.tz).date()
        iv = self.intervals(local - timedelta(days=10), local + timedelta(days=16))
        cur = next(((s, e) for s, e in iv if s <= at < e), None)
        if cur:
            return {'open': True, 'state': 'TRADEABLE', 'reason': None, 'next_open': None, 'next_close': cur[1]}
        nxt = next((s for s, e in iv if s > at), None)
        # why closed: the holiday if today is one, else weekend / outside hours
        today = at.astimezone(self.tz).date()
        hol = _holiday(self.cal, today)
        if hol:
            reason = hol
        elif today.weekday() >= SAT and not self.key.startswith(('CRYPTO', 'WEEKEND')):
            reason = 'weekend'
        else:
            reason = 'outside trading hours'
        return {'open': False, 'state': 'CLOSED', 'reason': reason, 'next_open': nxt, 'next_close': None}


def _daily(days, o, c):
    return [(d, o, d, c) for d in days]


WEEK = (MON, TUE, WED, THU, FRI)


def _overnight(prev_open, close):                                              # session that starts the evening before: Sun 18:00 -> Mon 17:00 ... Thu 18:00 -> Fri 17:00
    return [((d - 1) % 7, prev_open, d, close) for d in WEEK]


SCHEDULES = {s.key: s for s in [
    Sched('FX', 'America/New_York', [(SUN, '17:00', FRI, '17:00')], 'FX', 'blackout', 'FX: Sunday 17:00 to Friday 17:00 New York'),
    Sched('CRYPTO', 'UTC', [(MON, '00:00', MON, '00:00')], None, 'session', 'Crypto: every day, 24 hours'),
    Sched('US_CASH', 'America/New_York', _daily(WEEK, '09:30', '16:00'), 'US', 'session', 'US cash: 09:30-16:00 New York'),
    Sched('US_24H', 'America/New_York', [(SUN, '20:00', FRI, '20:00')], 'US', 'blackout', '24-hour US shares: Sunday 20:00 to Friday 20:00 New York'),
    Sched('XETR', 'Europe/Berlin', _daily(WEEK, '09:00', '17:30'), 'XETR', 'session', 'Germany / Eurex: 09:00-17:30 Frankfurt'),
    Sched('EURONEXT', 'Europe/Paris', _daily(WEEK, '09:00', '17:30'), 'EURONEXT', 'session', 'Euronext: 09:00-17:30 Paris'),
    Sched('MADRID', 'Europe/Madrid', _daily(WEEK, '09:00', '17:30'), 'XETR', 'session', 'Spain: 09:00-17:30 Madrid'),
    Sched('CH', 'Europe/Zurich', _daily(WEEK, '09:00', '17:30'), None, 'session', 'Switzerland: 09:00-17:30 Zurich'),
    Sched('SE', 'Europe/Stockholm', _daily(WEEK, '09:00', '17:30'), None, 'session', 'Sweden: 09:00-17:30 Stockholm'),
    Sched('NO', 'Europe/Oslo', _daily(WEEK, '09:00', '16:20'), None, 'session', 'Norway: 09:00-16:20 Oslo'),
    Sched('UK', 'Europe/London', _daily(WEEK, '08:00', '16:30'), 'UK', 'session', 'UK: 08:00-16:30 London'),
    Sched('JP', 'Asia/Tokyo', _daily(WEEK, '09:00', '11:30') + _daily(WEEK, '12:30', '15:30'), 'JP', 'session', 'Japan: 09:00-11:30 and 12:30-15:30 Tokyo'),
    Sched('HK', 'Asia/Hong_Kong', _daily(WEEK, '09:30', '12:00') + _daily(WEEK, '13:00', '16:00'), 'HK', 'session', 'Hong Kong: 09:30-12:00 and 13:00-16:00'),
    Sched('CN', 'Asia/Shanghai', _daily(WEEK, '09:30', '11:30') + _daily(WEEK, '13:00', '15:00'), None, 'session', 'China A-shares: 09:30-11:30 and 13:00-15:00 Shanghai'),
    Sched('SG', 'Asia/Singapore', _daily(WEEK, '09:00', '17:00'), None, 'session', 'Singapore: 09:00-17:00'),
    Sched('TW', 'Asia/Taipei', _daily(WEEK, '09:00', '13:30'), None, 'session', 'Taiwan: 09:00-13:30 Taipei'),
    Sched('IN', 'Asia/Kolkata', _daily(WEEK, '09:15', '15:30'), None, 'session', 'India: 09:15-15:30 Mumbai'),
    Sched('AU', 'Australia/Sydney', _daily(WEEK, '10:00', '16:00'), 'AU', 'session', 'Australia: 10:00-16:00 Sydney'),
    Sched('ZA', 'Africa/Johannesburg', _daily(WEEK, '09:00', '17:00'), 'ZA', 'session', 'South Africa: 09:00-17:00 Johannesburg'),
    Sched('COMEX', 'America/New_York', _overnight('18:00', '17:00'), 'CME', 'session', 'CME metals / energy / US rates: Sunday 18:00 to Friday 17:00 New York, daily break 17:00-18:00'),
    Sched('ICE_UK', 'Europe/London', _daily(WEEK, '01:00', '23:00'), 'UK', 'session', 'ICE Europe (Brent, gas oil): 01:00-23:00 London'),
    Sched('CBOT', 'America/Chicago', _overnight('19:00', '07:45') + _daily(WEEK, '08:30', '13:20'), 'CME', 'session', 'CBOT grains: 19:00-07:45 and 08:30-13:20 Chicago'),
    Sched('CME_LIVE', 'America/Chicago', _daily(WEEK, '08:30', '13:05'), 'CME', 'session', 'CME livestock: 08:30-13:05 Chicago'),
    Sched('LUMBER', 'America/Chicago', _daily(WEEK, '09:00', '15:05'), 'CME', 'session', 'CME lumber: 09:00-15:05 Chicago'),
    Sched('ICE_COCOA', 'America/New_York', _daily(WEEK, '04:45', '13:30'), 'US', 'session', 'ICE US cocoa: 04:45-13:30 New York'),
    Sched('ICE_SUGAR', 'America/New_York', _daily(WEEK, '03:30', '14:00'), 'US', 'session', 'ICE US sugar: 03:30-14:00 New York'),
    Sched('ICE_COFFEE', 'America/New_York', _daily(WEEK, '04:15', '13:30'), 'US', 'session', 'ICE US coffee: 04:15-13:30 New York'),
    Sched('ICE_COTTON', 'America/New_York', _overnight('21:00', '14:20'), 'US', 'session', 'ICE US cotton: 21:00-14:20 New York'),
    Sched('ICE_OJ', 'America/New_York', _daily(WEEK, '08:00', '14:00'), 'US', 'session', 'ICE US orange juice: 08:00-14:00 New York'),
    Sched('LON_SOFTS', 'Europe/London', _daily(WEEK, '09:00', '17:30'), 'UK', 'session', 'London softs / wheat: 09:00-17:30 London'),
    Sched('LME', 'Europe/London', _daily(WEEK, '01:00', '19:00'), 'UK', 'session', 'LME metals: 01:00-19:00 London'),
    Sched('SGX_IRON', 'Asia/Singapore', _daily(WEEK, '08:00', '16:30'), None, 'session', 'Iron ore: 08:00-16:30 Singapore'),
    Sched('EUA', 'Europe/London', _daily(WEEK, '07:00', '17:00'), 'UK', 'session', 'Carbon / UK gas: 07:00-17:00 London'),
    Sched('TTF', 'Europe/Amsterdam', _daily(WEEK, '08:00', '18:00'), 'EURONEXT', 'session', 'Dutch TTF gas: 08:00-18:00 Amsterdam'),
    Sched('EUREX_BONDS', 'Europe/Berlin', _daily(WEEK, '08:00', '19:00'), 'XETR', 'session', 'Eurex bonds: 08:00-19:00 Frankfurt'),
    Sched('UK_GILT', 'Europe/London', _daily(WEEK, '08:00', '17:00'), 'UK', 'session', 'Long Gilt: 08:00-17:00 London'),
    Sched('ICE_STIR', 'Europe/London', _daily(WEEK, '07:00', '18:00'), 'UK', 'session', 'SONIA / Euribor: 07:00-18:00 London'),
    Sched('JGB', 'Asia/Tokyo', _daily(WEEK, '08:45', '15:15'), 'JP', 'session', 'Japanese government bond: 08:45-15:15 Tokyo'),
    Sched('WEEKEND', 'Europe/London', [(FRI, '22:00', SUN, '22:00')], None, 'session', 'Weekend markets: Friday 22:00 to Sunday 22:00 London'),
]}


# ---------------------------------------------------------------------------------------------- which schedule a market follows
_NAME_RULES = [  # (regex on the market's name, schedule key); first match wins
    (r'^Weekend', 'WEEKEND'),
    (r'Germany 40|EU Stocks|EU Volatility', 'XETR'), (r'France 40|Netherlands 25', 'EURONEXT'), (r'Spain 35', 'MADRID'), (r'Switzerland', 'CH'), (r'Sweden 30', 'SE'),
    (r'Norway', 'NO'), (r'FTSE 100', 'UK'), (r'Japan 225|Tokyo', 'JP'), (r'Hong Kong|China H-Shares', 'HK'), (r'China A50', 'CN'), (r'Singapore', 'SG'), (r'Taiwan', 'TW'),
    (r'India Index', 'IN'), (r'Australia 200', 'AU'), (r'South Africa 40', 'ZA'),
    (r'^US (Tech 100|500|Russell|Fang)|Wall Street|Volatility Index|Magnificent|AI Index|Cannabis|Crypto Stocks|Emerging Markets Index|Inflation Index', 'US_CASH'),
    (r'Gold|Silver|Platinum|Palladium|Copper', 'COMEX'),
    (r'Natural Gas - EU TTF', 'TTF'), (r'UK Natural Gas|Carbon Emissions', 'EUA'), (r'Oil - Brent|London Gas Oil', 'ICE_UK'),
    (r'Oil - US Crude|Natural Gas|No Lead Gasoline|Heating Oil', 'COMEX'),
    (r'Corn|Wheat.*Chicago|Chicago Wheat|Soybean|Oats|Rough Rice', 'CBOT'), (r'Live Cattle|Lean Hogs', 'CME_LIVE'), (r'Lumber', 'LUMBER'),
    (r'New York Cocoa', 'ICE_COCOA'), (r'NY Sugar', 'ICE_SUGAR'), (r'Coffee Arabica', 'ICE_COFFEE'), (r'NY Cotton', 'ICE_COTTON'), (r'NY Orange Juice', 'ICE_OJ'),
    (r'London Cocoa|London Sugar|Coffee Robusta|London Wheat', 'LON_SOFTS'), (r'Zinc|Lead|Aluminium', 'LME'), (r'Iron Ore', 'SGX_IRON'),
    (r'T-Note|Treasury Bond|Ultra Treasury|SOFR|Fed Funds', 'COMEX'), (r'Buxl|Bobl|Bund|Schatz|BTP|OAT', 'EUREX_BONDS'), (r'Gilt', 'UK_GILT'), (r'SONIA|Euribor', 'ICE_STIR'),
    (r'Japanese Government Bond', 'JGB'),
    (r'Bitcoin|Ether\b|Ether/|Crypto 10', 'CRYPTO'),
    (r'^[A-Z]{3}/[A-Z]{3}|Dollar Basket|EMFX', 'FX'),
]
_CCY_KEY = {'USD': 'US_CASH', 'ZAR': 'ZA', 'JPY': 'JP', 'GBX': 'UK', 'GBP': 'UK', 'AUD': 'AU', 'CHF': 'CH', 'SEK': 'SE', 'NOK': 'NO', 'HKD': 'HK', 'EUR': 'EURONEXT'}
_meta, _meta_lock, _keys = {}, threading.Lock(), {}


def _load():
    with _meta_lock:
        if _meta:
            return
        try:
            routes = json.load(open(os.path.join(HERE, 'mock', 'routes.json'), encoding='utf-8'))
        except (OSError, ValueError):
            routes = {}
        for k, v in routes.items():
            m = re.search(r'findergateway/v2/instruments\?category=(\w+)', k)
            if not m or not isinstance(v.get('body'), dict):
                continue
            for i in ((v['body'].get('results') or {}).get('instruments')) or []:
                epic = i.get('epic') or (i.get('referenceEpic') if m.group(1) == 'OPTIONS' else '')       # an option series is identified by the market it is written on
                if epic and epic not in _meta:
                    _meta[epic] = {'cat': m.group(1), 'name': i.get('name') or '', 'ccy': i.get('baseCurrency') or '', 'under': i.get('underlyingName') or ''}


_names = {}


def _norm(n):
    return re.sub(r'\s+', ' ', re.sub(r'\s*\([^)]*\)', '', n or '')).strip().lower()


def _by_underlying(under):
    """the schedule of a share or coin that a knock-out is written on (looked up by name among the catalogue's shares, ETFs and coins)"""
    if not _names:
        for e, m in _meta.items():
            if m['cat'] in ('EQUITIES', 'ETF', 'CRYPTOCURRENCY') and m['name']:
                _names.setdefault(_norm(m['name']), e)
    e = _names.get(_norm(under))
    return schedule_key(e) if e else None


_SHARE_HOMES = [  # single shares that only appear as the underlying of a knock-out: their home exchange
    (r'AAC Technologies|AIA Group|CNOOC|China Construction|Galaxy Entertainment|Geely|PetroChina|Sands China|Sunny Optical', 'HK'),
    (r'Adidas|BASF|Bayer|Bayerische Motoren|Commerzbank|Daimler|Deutsche|Lufthansa|Infineon|SAP AG|Thyssenkrupp', 'XETR'),
    (r'Air France|BNP Paribas|Renault|Societe Generale|Valeo|Vallourec', 'EURONEXT'), (r'Banco |Inditex|Telefonica', 'MADRID'),
    (r'CSL Ltd|Commonwealth Bank|Fortescue|Telstra|a2 Milk', 'AU'),
    (r'City Developments|DBS Group|Keppel|Oversea-Chinese|United Overseas|Venture Corp|Wilmar|Yangzijiang', 'SG'), (r'Swedbank', 'SE')]


def _by_home(name):
    for rx, key in _SHARE_HOMES:
        if re.search(rx, name):
            return key
    return None


def _by_name(name):
    for rx, key in _NAME_RULES:
        if re.search(rx, name):
            return key
    return None


def schedule_key(epic):
    """the schedule key of a market, or None (unknown markets are treated as open)"""
    if epic in _keys:
        return _keys[epic]
    _load()
    m = _meta.get(epic)
    key = None
    if m:
        cat, name = m['cat'], m['name']
        if cat == 'FX':
            key = 'FX'
        elif cat == 'CRYPTOCURRENCY':
            key = 'CRYPTO'
        elif cat in ('EQUITIES', 'ETF'):
            if name.startswith('Weekend'):
                key = 'WEEKEND'
            elif '(24 Hours)' in name:
                key = 'US_24H'
            elif re.search(r'\.D\.\d+HK\.|HK\b', epic) or re.search(r'\(HK\)|Tencent|Alibaba|Byd|UBTech', name):
                key = 'HK'
            elif m['ccy'] == 'EUR' and re.search(r'Volkswagen|Siemens|SAP|Deutsche|Allianz', name):
                key = 'XETR'
            else:
                key = _CCY_KEY.get(m['ccy'], 'US_CASH')
        elif cat == 'OPTIONS':
            key = 'US_24H' if '(24 Hours)' in m['under'] else (_by_name(m['under']) or _by_name(name))
        elif cat == 'KNOCKOUTS':
            under = re.sub(r'\s*(Bull|Bear)\s*KO.*$', '', name) or m['under']
            key = 'US_24H' if '(24 Hours)' in under else (_by_name(under) or _by_underlying(under) or _by_home(under) or _by_name(m['under']))
        else:
            key = _by_name(name)
    else:                                                                      # markets with recorded details but no catalogue entry
        if re.match(r'^CS\.D\.[A-Z]{6}\.', epic):
            key = 'FX'
        elif 'SUNGOLD' in epic:
            key = 'WEEKEND'
        elif 'GOLD' in epic:
            key = 'COMEX'
        elif re.search(r'BITCOIN|ETH|CRYPTO|\.D\.(SOL|XRP|DOG|LTC|ADA)', epic):
            key = 'CRYPTO'
    _keys[epic] = key
    return key


_cache = {}


def status(epic, at=None):
    at = at or now()
    key = schedule_key(epic)
    if key is None:
        return {'open': True, 'state': 'TRADEABLE', 'reason': None, 'next_open': None, 'next_close': None, 'schedule': None, 'tz': None}
    ck = (key, int(at.timestamp() // 15))
    st = _cache.get(ck)
    if st is None:
        st = dict(SCHEDULES[key].status(at))
        if len(_cache) > 4000:
            _cache.clear()
        _cache[ck] = st
    out = dict(st, schedule=key, tz=SCHEDULES[key].tzname)
    return out


def closed_message(st, viewer_tz=None):
    """'Market closed' plus when it opens again, in the viewer's time zone and in the market's own"""
    if st['open']:
        return ''
    msg = 'Market closed'
    if st.get('reason') and st['reason'] not in ('outside trading hours', 'weekend'):
        msg += ' (%s)' % st['reason']
    if st.get('next_open'):
        o = st['next_open']
        here = ZoneInfo(st['tz'])
        mine = None
        if viewer_tz:
            try:
                mine = ZoneInfo(viewer_tz)
            except Exception:
                mine = None
        mine = mine or UTC
        mine_s = o.astimezone(mine).strftime('%a %d %b %H:%M')
        mkt_s = o.astimezone(here).strftime('%a %H:%M')
        label = viewer_tz if (viewer_tz and mine is not UTC) else 'UTC'
        msg += '. Opens %s (%s); %s market time (%s)' % (mine_s, label, mkt_s, st['tz'].split('/')[-1].replace('_', ' '))
    return msg
