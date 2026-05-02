export const Log = async (stack, level, pkg, message) => {
  try {
    await fetch("http://20.207.122.28/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message
      })
    });
  } catch (err) {
    console.log("log failed");
  }
};
