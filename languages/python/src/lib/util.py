import subprocess

COPY_BIN = "pbcopy"


def copy_string(s: str) -> None:
    process = subprocess.Popen(
        [COPY_BIN],
        stdin=subprocess.PIPE,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
        text=True,
    )

    stdout, stderr = process.communicate(s)

    if process.returncode != 0:
        raise subprocess.CalledProcessError(
            process.returncode, COPY_BIN, output=stdout, stderr=stderr
        )

    print("<Result copied to clipboard>")
