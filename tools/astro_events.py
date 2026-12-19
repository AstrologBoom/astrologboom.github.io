#!/usr/bin/env python3
"""Небесные события за период: фазы Луны, затмения, станции планет (ретро/директ),
вход планет в знаки (тропический зодиак). Эфемериды Moshier — файлы не нужны.
Установка: pip install pyswisseph tzdata
Запуск: python tools/astro_events.py --from 2026-12-19 --days 21 [--tz Europe/Kyiv] [--json]
"""
import argparse, json, sys
from datetime import datetime, timedelta, timezone
import swisseph as swe

FL = swe.FLG_MOSEPH | swe.FLG_SPEED
SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"]
PLANETS = {"Sun": swe.SUN, "Moon": swe.MOON, "Mercury": swe.MERCURY, "Venus": swe.VENUS, "Mars": swe.MARS,
           "Jupiter": swe.JUPITER, "Saturn": swe.SATURN, "Uranus": swe.URANUS, "Neptune": swe.NEPTUNE, "Pluto": swe.PLUTO}

def lon(jd, p):
    return swe.calc_ut(jd, p, FL)[0][0]

def speed(jd, p):
    return swe.calc_ut(jd, p, FL)[0][3]

def bisect(f, a, b, it=50):
    fa = f(a)
    for _ in range(it):
        m = (a + b) / 2
        fm = f(m)
        if (fa <= 0) == (fm <= 0):
            a, fa = m, fm
        else:
            b = m
    return (a + b) / 2

def elong(jd):  # Луна - Солнце, -180..180
    d = (lon(jd, swe.MOON) - lon(jd, swe.SUN)) % 360
    return d - 360 if d > 180 else d

def to_dt(jd):
    y, m, d, h = swe.revjul(jd)
    return datetime(y, m, d, tzinfo=timezone.utc) + timedelta(hours=h)

def sign_deg(l):
    return SIGNS[int(l // 30) % 12], round(l % 30, 2)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="start", required=True)
    ap.add_argument("--days", type=int, default=21)
    ap.add_argument("--tz", default="Europe/Kyiv")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    from zoneinfo import ZoneInfo
    tz = ZoneInfo(a.tz)
    d0 = datetime.strptime(a.start, "%Y-%m-%d").replace(tzinfo=timezone.utc)
    j0 = swe.julday(d0.year, d0.month, d0.day, 0.0)
    j1 = j0 + a.days
    ev = []

    def add(jd, kind, **kw):
        u = to_dt(jd)
        ev.append(dict(utc=u.strftime("%Y-%m-%d %H:%M"), local=u.astimezone(tz).strftime("%Y-%m-%d %H:%M"), kind=kind, **kw))

    # Фазы Луны: новолуние (0) и полнолуние (180)
    step, jd = 0.25, j0
    while jd < j1:
        e1, e2 = elong(jd), elong(jd + step)
        if e1 < 0 <= e2 and e2 - e1 < 90:
            t = bisect(elong, jd, jd + step)
            s, dg = sign_deg(lon(t, swe.SUN)); add(t, "new_moon", sign=SIGNS[(SIGNS.index(s) )], degree=dg)
        if (e1 > 0 and e2 < 0) and (abs(e1) > 90):
            f = lambda x: (elong(x) % 360) - 180
            t = bisect(f, jd, jd + step)
            s, dg = sign_deg(lon(t, swe.MOON)); add(t, "full_moon", sign=s, degree=dg)
        jd += step

    # Затмения
    t = j0
    while True:
        r, tret = swe.sol_eclipse_when_glob(t, swe.FLG_MOSEPH, 0, False)
        if tret[0] >= j1: break
        if tret[0] >= j0:
            typ = "total" if r & swe.ECL_TOTAL else "annular" if r & swe.ECL_ANNULAR else "hybrid" if r & swe.ECL_ANNULAR_TOTAL else "partial"
            s, dg = sign_deg(lon(tret[0], swe.SUN)); add(tret[0], "solar_eclipse", type=typ, sign=s, degree=dg)
        t = tret[0] + 20
    t = j0
    while True:
        r, tret = swe.lun_eclipse_when(t, swe.FLG_MOSEPH, 0, False)
        if tret[0] >= j1: break
        if tret[0] >= j0:
            typ = "total" if r & swe.ECL_TOTAL else "partial" if r & swe.ECL_PARTIAL else "penumbral"
            s, dg = sign_deg(lon(tret[0], swe.MOON)); add(tret[0], "lunar_eclipse", type=typ, sign=s, degree=dg)
        t = tret[0] + 20

    # Станции и вход в знаки (без Луны)
    for name, p in PLANETS.items():
        if name == "Moon":
            continue
        jd = j0
        st = 1.0 if name in ("Mercury", "Venus", "Mars", "Sun") else 5.0
        while jd < j1:
            n = jd + st
            s1, s2 = speed(jd, p), speed(n, p)
            if name != "Sun" and (s1 < 0) != (s2 < 0):
                t = bisect(lambda x: speed(x, p), jd, n)
                sg, dg = sign_deg(lon(t, p)); add(t, "station_retrograde" if s2 < 0 else "station_direct", body=name, sign=sg, degree=dg)
            g1, g2 = int(lon(jd, p) // 30), int(lon(n, p) // 30)
            if g1 != g2 and not (g1 == 11 and g2 == 0 and False):
                bnd = (g2 if (g2 - g1) % 12 == 1 else g1) * 30 % 360
                f = lambda x: ((lon(x, p) - bnd + 180) % 360) - 180
                t = bisect(f, jd, n)
                add(t, "ingress", body=name, sign=SIGNS[int(lon(t + 0.01, p) // 30) % 12])
            jd = n

    ev.sort(key=lambda e: e["utc"])
    if a.json:
        print(json.dumps(ev, ensure_ascii=False, indent=1))
    else:
        for e in ev:
            extra = " ".join(f"{k}={v}" for k, v in e.items() if k not in ("utc", "local", "kind"))
            print(f"{e['local']} ({a.tz})  {e['utc']} UTC  {e['kind']}  {extra}")

if __name__ == "__main__":
    main()
