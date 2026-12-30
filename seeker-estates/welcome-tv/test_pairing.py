import unittest

from pairing import LOCK_SECONDS, Pairing, team_pin


class Clock:
    t = 1000.0

    def __call__(self):
        return self.t


class PairingRules(unittest.TestCase):
    def setUp(self):
        self.clock = Clock()
        self.p = Pairing("123456", self.clock)

    def test_pair_then_key_is_handed_over_once(self):
        code = self.p.new_code()
        self.assertEqual(self.p.status(code), "waiting")
        self.assertTrue(self.p.assign(code.lower(), "abc"))
        self.assertEqual(self.p.status(code), "abc")
        self.assertEqual(self.p.status(code), "expired")

    def test_code_expires(self):
        code = self.p.new_code()
        self.clock.t += 601
        self.assertFalse(self.p.assign(code, "abc"))
        self.assertEqual(self.p.status(code), "expired")
        self.assertFalse(self.p.assign("NOPE22", "abc"))

    def test_pin_and_lockout(self):
        self.assertIs(self.p.pin_ok(" 123456 "), True)
        for _ in range(5):
            self.assertIs(self.p.pin_ok("000000"), False)
        self.assertEqual(self.p.pin_ok("123456"), "locked")
        self.clock.t += LOCK_SECONDS + 1
        self.assertIs(self.p.pin_ok("123456"), True)

    def test_no_pin_means_no_pairing(self):
        self.assertEqual(Pairing("").pin_ok(""), "locked")
        self.assertRegex(team_pin("secret"), r"^\d{6}$")


if __name__ == "__main__":
    unittest.main()
