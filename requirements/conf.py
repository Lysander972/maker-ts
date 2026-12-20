project = "maker-ts 工具链需求"
# @need implementation: impl-sphinx-needs
extensions = ["sphinx_needs"]
needs_from_toml = "needs.toml"
needs_id_regex = r"^[a-z][a-z0-9-]+$"
root_doc = "index"
language = "zh_CN"
exclude_patterns = [".venv/**"]
