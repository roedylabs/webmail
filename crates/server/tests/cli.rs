//! The binary as a user calls it.

use std::process::{Command, Output};

fn run(args: &[&str]) -> Output {
    Command::new(env!("CARGO_BIN_EXE_roedy-webmail"))
        .args(args)
        .output()
        .expect("roedy-webmail starts")
}

#[test]
fn prints_its_version() {
    let output = run(&["--version"]);
    assert!(output.status.success());
    assert_eq!(
        String::from_utf8_lossy(&output.stdout),
        concat!("roedy-webmail ", env!("CARGO_PKG_VERSION"), "\n")
    );
}

#[test]
fn explains_its_usage_for_anything_else() {
    for args in [&[][..], &["serve"], &["--version", "extra"]] {
        let output = run(args);
        assert_eq!(output.status.code(), Some(2), "{args:?}");
        assert!(output.stdout.is_empty(), "{args:?}");
        assert!(
            String::from_utf8_lossy(&output.stderr).starts_with("usage: roedy-webmail"),
            "{args:?}"
        );
    }
}
