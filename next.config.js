/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    console.log("[next.config] webpack hook running");

    // Debug dump
    function dump(rules, level = 0) {
      const pad = "  ".repeat(level);
      rules.forEach((rule, i) => {
        const testStr = rule?.test?.toString?.() ?? "no-test";
        console.log(`${pad}- Rule[${i}] test=${testStr}`);
        if (rule.oneOf) dump(rule.oneOf, level + 1);
        if (rule.rules) dump(rule.rules, level + 1);
      });
    }
    dump(config.module.rules);

    // 1. Find the default rule that handles images (incl. svg) and exclude .svg
    const imageRule = config.module.rules.find(
      (rule) =>
        rule.test && rule.test instanceof RegExp && rule.test.test(".svg")
    );
    if (imageRule) {
      imageRule.exclude = /\.svg$/i;
      console.log("[next.config] excluded .svg from default image loader");
    }

    // 2. Add SVGR loader for .svg
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: [
        {
          loader: "@svgr/webpack",
          options: { icon: true },
        },
      ],
    });

    return config;
  },
};

module.exports = nextConfig;
