
# MQTT FULL GUIDE – TCP vs WebSocket (Beginner → Advanced)

## 1. MQTT là gì?
MQTT (Message Queuing Telemetry Transport) là một **giao thức truyền thông publish/subscribe** nhẹ, chạy trên mô hình client–broker.

### Đặc điểm chính:
- Nhẹ, ít overhead
- Hoạt động tốt trên mạng yếu, không ổn định
- Hỗ trợ realtime
- Phù hợp cho IoT, backend, realtime system

---

## 2. Kiến trúc MQTT

```
Publisher  ──▶
              MQTT Broker  ──▶  Subscriber
Publisher  ──▶
```

- **Broker**: trung tâm nhận & phân phối message (Mosquitto, EMQX, HiveMQ…)
- **Publisher**: gửi message lên topic
- **Subscriber**: nhận message từ topic

---

## 3. Topic & Publish / Subscribe

- Topic là chuỗi phân cấp:
```
bondy/notify
bondy/chat/global
device/+/status
```

- Publisher gửi message lên topic
- Subscriber đăng ký (subscribe) topic để nhận message

---

## 4. MQTT hoạt động trên tầng nào?

MQTT **không tự truyền dữ liệu**, nó cần 1 **transport layer** bên dưới:

| Transport | Có dùng được |
|---------|--------------|
| TCP | ✅ |
| WebSocket | ✅ |
| HTTP | ❌ |
| UDP | ❌ (MQTT-SN là biến thể khác) |

👉 Vì vậy mới có:
- MQTT over TCP
- MQTT over WebSocket

---

## 5. MQTT over TCP (MQTT thuần)

### 5.1. MQTT over TCP là gì?
- MQTT chạy **trực tiếp trên TCP socket**
- Port mặc định: **1883**
- Không qua HTTP, không WebSocket

### 5.2. Khi nào sử dụng MQTT over TCP?

✅ Dùng khi:
- Backend service (NodeJS, Java, Go, Python…)
- IoT device (ESP32, Raspberry Pi…)
- Microservice giao tiếp nội bộ
- Worker, cronjob

❌ Không dùng cho browser

### 5.3. Ưu điểm
- Overhead thấp nhất
- Độ trễ thấp
- Ổn định
- Tiết kiệm tài nguyên

### 5.4. Ví dụ NodeJS
```js
mqtt.connect("mqtt://localhost:1883");
```

---

## 6. MQTT over WebSocket

### 6.1. Tại sao cần MQTT over WebSocket?
- Browser **KHÔNG cho mở TCP socket**
- Browser chỉ cho:
  - HTTP/HTTPS
  - WebSocket

👉 MQTT phải được **đóng gói trong WebSocket**

### 6.2. MQTT over WebSocket là gì?
- MQTT protocol **không đổi**
- Chỉ thay transport:
```
MQTT packet → WebSocket frame → TCP
```

### 6.3. Port thường dùng
- 9001 (dev)
- 443 (production – wss)

### 6.4. Khi nào dùng MQTT over WebSocket?

✅ Dùng khi:
- Frontend web (HTML, React, Vue)
- Dashboard realtime
- Notification realtime
- Chat, feed, realtime UI

❌ Không nên dùng cho backend nếu không cần browser

### 6.5. Ví dụ Frontend
```js
mqtt.connect("ws://localhost:9001");
```

---

## 7. So sánh MQTT TCP vs MQTT WebSocket

| Tiêu chí | MQTT TCP | MQTT WebSocket |
|-------|---------|---------------|
| Transport | TCP | WebSocket |
| Browser dùng | ❌ | ✅ |
| Backend dùng | ✅ | ⚠️ |
| IoT dùng | ✅ | ❌ |
| Overhead | Thấp | Cao hơn |
| Độ trễ | Thấp | Cao hơn chút |

---

## 8. Retained Message

### 8.1. Retained Message là gì?
- Broker lưu **message cuối cùng của topic**
- Subscriber mới sẽ nhận ngay message đó

### 8.2. Publish retained
```js
client.publish("bondy/notify", "Hello", { retained: true });
```

### 8.3. Khi nào dùng retained?
- Thông báo hệ thống
- Trạng thái online/offline
- Config, banner, alert

### 8.4. Xóa retained message
```js
client.publish("bondy/notify", "", { retained: true });
```

---

## 9. Mosquitto & WebSocket

Mosquitto **KHÔNG bật WebSocket mặc định**.

Cần cấu hình:
```conf
listener 9001
protocol websockets
```

Nếu **bỏ file config**:
- Backend MQTT TCP vẫn hoạt động
- Frontend MQTT WebSocket **không connect được**

---

## 10. Luồng demo chuẩn

```
NodeJS (MQTT TCP)
        │
        ▼
 Mosquitto Broker
 1883 + 9001
        ▲
        │
 Browser (MQTT WebSocket)
```

---

## 11. Kết luận

- MQTT over TCP dùng cho backend & IoT
- MQTT over WebSocket dùng cho frontend web
- MQTT protocol giống nhau, chỉ khác transport
- Retained message hoạt động ở tầng MQTT

---

## 12. Keyword để research

```
mqtt over tcp
mqtt over websocket
mosquitto websocket
mqtt retained message
mqtt browser client
```

---

© MQTT Learning Notes – dùng cho học tập & đồ án
