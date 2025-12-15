module.exports = {
  apps: [
    {
      name: "insimedge-web",
      script: "npm",
      args: "run start",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};

