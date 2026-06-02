#!/usr/bin/env python3
import argparse
import os
import shutil
import time
from datetime import datetime


def read_cpu_times():
    with open("/proc/stat", "r", encoding="utf-8") as stat_file:
        fields = stat_file.readline().split()

    values = [int(value) for value in fields[1:]]
    idle = values[3] + values[4]
    total = sum(values)
    return idle, total


def get_cpu_usage(interval):
    first_idle, first_total = read_cpu_times()
    time.sleep(interval)
    second_idle, second_total = read_cpu_times()

    idle_delta = second_idle - first_idle
    total_delta = second_total - first_total
    if total_delta == 0:
        return 0.0

    return round((1 - idle_delta / total_delta) * 100, 2)


def get_memory_usage():
    memory = {}
    with open("/proc/meminfo", "r", encoding="utf-8") as meminfo:
        for line in meminfo:
            key, value = line.split(":", 1)
            memory[key] = int(value.strip().split()[0])

    total = memory["MemTotal"]
    available = memory["MemAvailable"]
    used_percent = (total - available) / total * 100
    return round(used_percent, 2)


def get_disk_usage(path):
    usage = shutil.disk_usage(path)
    return round(usage.used / usage.total * 100, 2)


def get_process_count():
    return sum(entry.isdigit() for entry in os.listdir("/proc"))


def write_message(message, log_path):
    print(message)
    with open(log_path, "a", encoding="utf-8") as log_file:
        log_file.write(message + "\n")


def report_metric(name, value, threshold, unit, log_path):
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    status = "ALERT" if value > threshold else "OK"
    message = (
        f"{timestamp} | {status} | {name} is {value}{unit} "
        f"(threshold {threshold}{unit})"
    )
    write_message(message, log_path)


def parse_args():
    parser = argparse.ArgumentParser(
        description="Monitor Linux CPU, memory, disk, and process count."
    )
    parser.add_argument("--cpu", type=float, default=80.0, help="CPU usage threshold")
    parser.add_argument(
        "--memory", type=float, default=80.0, help="Memory usage threshold"
    )
    parser.add_argument("--disk", type=float, default=85.0, help="Disk usage threshold")
    parser.add_argument(
        "--processes", type=int, default=300, help="Running process count threshold"
    )
    parser.add_argument(
        "--path", default="/", help="Filesystem path to check for disk usage"
    )
    parser.add_argument(
        "--interval", type=float, default=1.0, help="CPU sampling interval in seconds"
    )
    parser.add_argument(
        "--log", default="health_alerts.log", help="Console report log file"
    )
    return parser.parse_args()


def main():
    args = parse_args()

    if not os.path.exists("/proc/stat") or not os.path.exists("/proc/meminfo"):
        raise SystemExit("This script is intended to run on Linux systems with /proc.")

    report_metric("CPU usage", get_cpu_usage(args.interval), args.cpu, "%", args.log)
    report_metric("Memory usage", get_memory_usage(), args.memory, "%", args.log)
    report_metric("Disk usage", get_disk_usage(args.path), args.disk, "%", args.log)
    report_metric(
        "Running process count", get_process_count(), args.processes, "", args.log
    )


if __name__ == "__main__":
    main()
