#!/usr/bin/env python3
import argparse
import time
from datetime import datetime
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


def check_application(url, timeout):
    request = Request(url, headers={"User-Agent": "AccuKnox-Health-Checker/1.0"})
    start = time.monotonic()

    try:
        with urlopen(request, timeout=timeout) as response:
            elapsed = time.monotonic() - start
            status_code = response.getcode()
            is_up = 200 <= status_code < 400
            return is_up, status_code, elapsed, None
    except HTTPError as error:
        elapsed = time.monotonic() - start
        return False, error.code, elapsed, str(error)
    except URLError as error:
        elapsed = time.monotonic() - start
        return False, None, elapsed, str(error.reason)
    except TimeoutError as error:
        elapsed = time.monotonic() - start
        return False, None, elapsed, str(error)


def write_message(message, log_path):
    print(message)
    if log_path:
        with open(log_path, "a", encoding="utf-8") as log_file:
            log_file.write(message + "\n")


def parse_args():
    parser = argparse.ArgumentParser(
        description="Check whether an application is up or down using HTTP status codes."
    )
    parser.add_argument("url", help="Application URL to check")
    parser.add_argument(
        "--timeout", type=float, default=10.0, help="Request timeout in seconds"
    )
    parser.add_argument("--log", help="Optional log file path")
    return parser.parse_args()


def main():
    args = parse_args()
    is_up, status_code, elapsed, error = check_application(args.url, args.timeout)

    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    status = "UP" if is_up else "DOWN"

    if status_code is not None:
        detail = (
            f"{args.url} responded with HTTP {status_code} in {elapsed:.2f}s"
        )
    else:
        detail = f"{args.url} did not respond in {elapsed:.2f}s"

    if error:
        detail = f"{detail} | Error: {error}"

    write_message(f"{timestamp} | {status} | {detail}", args.log)
    raise SystemExit(0 if is_up else 1)


if __name__ == "__main__":
    main()
