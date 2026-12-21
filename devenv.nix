{
  pkgs,
  config,
  ...
}: {
  packages = with pkgs; [
    git
    vtsls
    typescript-language-server
    tailwindcss-language-server
    vscode-langservers-extracted
    superhtml
    dockerfile-language-server
    prettier
  ];

  git-hooks.hooks = {
    check-added-large-files.enable = true;
    check-merge-conflicts.enable = true;
    detect-private-keys.enable = true;
    end-of-file-fixer = {
      enable = true;
      excludes = ["devenv.lock" "\\.patch$"];
    };
    trim-trailing-whitespace = {
      enable = true;
      excludes = ["\\.patch$"];
    };
    check-json = {
      enable = true;
      excludes = ["tsconfig.json"];
    };
    check-yaml.enable = true;
    alejandra.enable = true;
    prettier.enable = true;
    eslint.enable = true;
  };

  languages.javascript = {
    enable = true;
    bun = {
      enable = true;
      install.enable = true;
    };
  };
  languages.typescript.enable = true;

  env.LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [pkgs.stdenv.cc.cc.lib];
  env.NODE_ENV = "development";

  scripts = {
    run-dev.exec = ''
      export AD_7_PORT=3124
      ${config.languages.javascript.bun.package}/bin/bun --hot src/server.ts
    '';
  };
}
