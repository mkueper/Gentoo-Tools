# Gentoo-Tools

A collection of small command-line utilities to simplify common configuration tasks on a Gentoo Linux system. These tools are written in C# and are designed to be run from the terminal.

## Included Tools

The following utilities are part of this collection:

1.  **`addkeyword`**
    This tool adds or updates an entry in a `/etc/portage/package.accept_keywords` file. It helps manage which package versions you are willing to install.

    *   **Usage:** `addkeyword "package" "keyword" "filename"`
    *   **Example:** `addkeyword "app-editors/vim" "~amd64" "vim"`

2.  **`addlicense`**
    This tool is used to add a license to a `/etc/portage/package.license` file, allowing the installation of packages with specific licenses.

    *   **Usage:** `addlicense "package" "license"`
    *   **Example:** `addlicense "sys-kernel/linux-firmware" "linux-fw-redistributable no-source-code"`

3.  **`addunmask`**
    Use this tool to unmask a specific package version by adding an entry to a `/etc/portage/package.unmask` file.

    *   **Usage:** `addunmask "package" "filename"`
    *   **Example:** `addunmask ">=dev-lang/rust-1.79" "rust"`

4.  **`nfocleaner`**
    This tool converts NFO files to clean UTF-8 text by removing control characters and replacing unsupported symbols.

    *   **Usage:** `nfocleaner "/path/to/file.nfo" ["/path/to/output.txt"]`
    *   **Example:** `nfocleaner "/home/user/download/info.nfo"`

## Building the Tools

The project includes a `publish.sh` script to build all utilities. The script compiles the projects as self-contained Linux executables.

To build the tools, simply run the script from the root directory of the project:
```bash
sh publish.sh
```
The executables will be placed in the `bin/Release/net8.0/linux-x64/publish/` directory of each respective project. For ease of use, you can copy these executables to a directory in your system's `PATH`, such as `/usr/local/bin`.

## Helpers Library

This project also contains a `Helpers` class library that provides common functions used by the other tools, such as file I/O operations.
