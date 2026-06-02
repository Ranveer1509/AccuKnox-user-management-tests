# Problem Statement 2

This submission implements two objectives using Python:

1. System Health Monitoring Script
2. Application Health Checker

The scripts use only Python standard libraries, so no extra packages are required.

## 1. System Health Monitoring Script

File:

```bash
system_health_monitor.py
```

Checks:

- CPU usage
- Memory usage
- Disk usage
- Running process count

If a metric crosses its configured threshold, the script prints an alert to the console and writes it to a log file.

Run:

```bash
python3 system_health_monitor.py
```

Run with custom thresholds:

```bash
python3 system_health_monitor.py --cpu 80 --memory 80 --disk 85 --processes 300 --log health_alerts.log
```

Example output:

```text
2026-06-02 09:30:00 | OK | CPU usage is 21.5% (threshold 80.0%)
2026-06-02 09:30:00 | ALERT | Disk usage is 91.2% (threshold 85.0%)
```

## 2. Application Health Checker

File:

```bash
app_health_checker.py
```

Checks an application's health using HTTP status codes.

Behavior:

- `UP`: HTTP status code is between 200 and 399
- `DOWN`: request fails, times out, or returns status code 400 or higher

Run:

```bash
python3 app_health_checker.py https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
```

Run with custom timeout and log file:

```bash
python3 app_health_checker.py https://example.com --timeout 5 --log app_health.log
```

Example output:

```text
2026-06-02 09:30:00 | UP | https://example.com responded with HTTP 200 in 0.42s
```
