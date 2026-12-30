import io
import json
import unittest

from chargeautomation import WifiSource, parse_wifi


class ParseWifi(unittest.TestCase):
    def test_labelled(self):
        self.assertEqual(parse_wifi("<p>WiFi name: Seeker Guest</p><p>Password: abc-123</p>"),
                         {"ssid": "Seeker Guest", "password": "abc-123", "text": ""})
        self.assertEqual(parse_wifi("SSID - VM1234567, Key - qwerty99")["ssid"], "VM1234567")
        self.assertEqual(parse_wifi("Name : VM0000000<br>Password : abcDEF123xy"),
                         {"ssid": "VM0000000", "password": "abcDEF123xy", "text": ""})
        self.assertEqual(parse_wifi("Network is TALK-99 and the password is zz11yy")["ssid"], "TALK-99")

    def test_unlabelled_is_shown_as_written(self):
        self.assertEqual(parse_wifi("BT-Hub6<br>xk39dkq"), {"ssid": "", "password": "", "text": "BT-Hub6\nxk39dkq"})
        self.assertIsNone(parse_wifi(""))


class Lookup(unittest.TestCase):
    def source(self, properties):
        calls = []

        def opener(req, timeout=0):
            calls.append(req.full_url)
            if req.full_url.endswith("/oauth/token"):
                return io.BytesIO(json.dumps({"data": {"access_token": "t", "expires_in": 3600}}).encode())
            pms = req.full_url.rsplit("/", 1)[1]
            return io.BytesIO(json.dumps({"data": properties.get(pms)}).encode())
        return WifiSource("id", "secret", opener), calls

    def test_second_listing_and_only_wifi_field(self):
        src, calls = self.source({"8": {"wifi_details": "Network: A Password: b", "access_code": "9999"}})
        self.assertEqual(src.wifi([7, 8]), {"ssid": "A", "password": "b", "text": ""})
        self.assertNotIn("9999", str(src._cache))
        n = len(calls)
        src.wifi([7, 8])
        self.assertEqual(len(calls), n)             # cached

    def test_not_configured(self):
        self.assertIsNone(WifiSource("", "").wifi([1]))


if __name__ == "__main__":
    unittest.main()
