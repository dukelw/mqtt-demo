const mqtt = require("mqtt");

// Kết nối MQTT TCP
const client = mqtt.connect("mqtt://localhost:1883");

client.on("connect", () => {
  console.log("✅ Connected to MQTT");

  client.publish(
    "bondy/notify",
    "Hello from NodeJS 👋",
    { retained: true }, // demo retained message
    () => {
      console.log("📤 Message sent (retained)");
      client.end();
    }
  );
});
