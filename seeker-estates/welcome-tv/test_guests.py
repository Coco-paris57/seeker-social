import unittest
from datetime import datetime

from guests import LONDON, GuestSource, current_stay


def b(apt, arrival, departure, first="Sam", **kw):
    return {"apartment": {"id": apt}, "arrival": arrival, "departure": departure, "firstname": first,
            "guest-name": first + " Surname", "check-out": "11:00", "language": "en", **kw}


def at(day, hh, mm=0):
    return datetime(2026, 12, day, hh, mm, tzinfo=LONDON)


class CurrentStay(unittest.TestCase):
    def test_mid_stay(self):
        s = current_stay([b(1, "2026-12-28", "2027-01-02")], 1, at(30, 20))
        self.assertEqual((s["first_name"], s["departure"], s["checkout_time"]), ("Sam", "2027-01-02", "11:00"))
        self.assertNotIn("Surname", str(s))

    def test_other_flat_cancelled_and_blocked_are_ignored(self):
        bookings = [b(2, "2026-12-28", "2027-01-02"), b(1, "2026-12-28", "2027-01-02", type="cancellation"),
                    b(1, "2026-12-28", "2027-01-02", **{"is-blocked-booking": True})]
        self.assertIsNone(current_stay(bookings, 1, at(30, 20)))

    def test_changeover_day(self):
        bookings = [b(1, "2026-12-30", "2027-01-02", "Ana"), b(1, "2026-12-27", "2026-12-30", "Ben")]
        self.assertEqual(current_stay(bookings, 1, at(30, 10, 59))["first_name"], "Ben")
        self.assertEqual(current_stay(bookings, 1, at(30, 11, 0))["first_name"], "Ana")

    def test_flat_listed_twice(self):
        bookings = [b(8, "2026-12-28", "2027-01-02", "Kim")]
        self.assertEqual(current_stay(bookings, [7, 8], at(30, 20))["first_name"], "Kim")

    def test_checkin_page_and_enquiries(self):
        link = "https://app.chargeautomation.com/securelink/AbC123xyZ9"
        note = f"Guest language: en CA_PRE_ARRIVAL_LINK : {link}."
        s = current_stay([b(1, "2026-12-28", "2027-01-02", notice=note, **{"guest-app-url": "https://guest.smoobu.com/x"})], 1, at(30, 20))
        self.assertEqual(s["guide_url"], link)
        self.assertEqual(current_stay([b(1, "2026-12-28", "2027-01-02", notice="see https://evil.example/securelink/x")], 1, at(30, 20))["guide_url"], "")
        self.assertIsNone(current_stay([b(1, "2026-12-28", "2027-01-02", type="enquiry")], 1, at(30, 20)))

    def test_empty_after_checkout(self):
        self.assertIsNone(current_stay([b(1, "2026-12-27", "2026-12-30")], 1, at(30, 12)))

    def test_smoobu_failure_shows_no_name(self):
        def boom():
            raise RuntimeError("down")
        g = GuestSource(fetch=boom)
        self.assertIsNone(g.stay(1, now=at(30, 12)))
        self.assertIn("down", g.error)


if __name__ == "__main__":
    unittest.main()
