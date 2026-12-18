//! Binary `roedy-webmail`. So far it only reports its version.

use std::process::ExitCode;

fn main() -> ExitCode {
    let args: Vec<_> = std::env::args_os().skip(1).collect();
    if args == ["--version"] {
        println!("roedy-webmail {}", env!("CARGO_PKG_VERSION"));
        ExitCode::SUCCESS
    } else {
        eprintln!("usage: roedy-webmail --version");
        ExitCode::from(2)
    }
}
