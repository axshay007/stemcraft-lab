export const WORKBOOK_PROJECTS = [
  {
    id: 'dual-sonar-obstacle-car',
    title: 'Dual-Sonar Obstacle Car',
    domain: 'robotics',
    archetype: 'rover',
    archetypeConfig: { variant: 'dual-v' },
    gradeRange: '6–10',
    ageGroup: '11–13 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    buildTime: '2.5–3 hrs',
    costInr: 1750,
    costUsd: 22,
    summary:
      '2WD V-chassis car with two angled front ultrasonic sensors (20–25° outward) that stops, reverses briefly, picks the clearer side, and steers away smoothly.',
    curriculumTags: ['RanchoLabs 11–13 yrs', 'Obstacle Car Doc v3', 'Arduino Uno + L298N'],
    abilities: [
      'Reads Left then Right HC-SR04 sensors sequentially to eliminate acoustic crosstalk.',
      'Confirms obstacles twice below 15 cm (OBSTACLE_CM) to ignore single noisy spikes.',
      'Reverses 180 ms and spins toward the side with wider open clearance above 25 cm.',
      '470–1000 µF capacitor across L298N 12V/GND prevents Arduino voltage-dip resets.',
    ],
    components: [
      { partId: 'chassis', name: 'V-Shaped 2WD Acrylic Chassis + Caster', qty: 1, spec: 'Slanted front edges for 22° angled sensors', voltage: '—', costInr: 280 },
      { partId: 'controller', name: 'Arduino Uno R3', qty: 1, spec: 'Reads dual sonars & drives L298N PWM', voltage: '5V / VIN', costInr: 450 },
      { partId: 'driver', name: 'L298N Motor Driver', qty: 1, spec: 'Remove ENA & ENB jumpers for D5/D6 PWM', voltage: '7.4V', costInr: 190 },
      { partId: 'sensor', name: 'HC-SR04 Ultrasonic Sensors (×2)', qty: 2, spec: 'Mounted 2–3 cm high, 8–10 cm apart', voltage: '5V', costInr: 220 },
      { partId: 'wheels', name: 'BO DC Gear Motors + Wheels', qty: 2, spec: 'Left & Right differential drive', voltage: '6–9V', costInr: 210 },
      { partId: 'battery', name: '2S 7.4V Li-Ion Pack + Switch', qty: 1, spec: 'Single 3.7V cell is too weak for L298N', voltage: '7.4V', costInr: 240 },
      { partId: 'cap', name: '470–1000 µF Electrolytic Capacitor', qty: 1, spec: '16V+ across L298N 12V & GND', voltage: '16V', costInr: 40 },
    ],
    connections: [
      { wireId: 'w-vcc-drv', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: '12V + VIN', colorName: 'Red', hex: '#dc2626', signal: 'Power', notes: 'Splits through switch to L298N 12V & Arduino VIN' },
      { wireId: 'w-gnd-drv', fromPart: 'battery', fromPin: 'GND', toPart: 'driver', toPin: 'GND', colorName: 'Black', hex: '#1f2937', signal: 'Ground', notes: 'Common GND across battery, L298N, capacitor & Uno' },
      { wireId: 'w-in1', fromPart: 'controller', fromPin: 'D5 / D2 / D3', toPart: 'driver', toPin: 'ENA / IN1 / IN2', colorName: 'Green', hex: '#16a34a', signal: 'Left Motor', notes: 'Remove ENA jumper for D5 PWM speed' },
      { wireId: 'w-in2', fromPart: 'controller', fromPin: 'D6 / D4 / D7', toPart: 'driver', toPin: 'ENB / IN3 / IN4', colorName: 'Blue', hex: '#2563eb', signal: 'Right Motor', notes: 'Remove ENB jumper for D6 PWM speed' },
      { wireId: 'w-trig', fromPart: 'sensor', fromPin: 'LEFT TRIG/ECHO', toPart: 'controller', toPin: 'D8 / D9', colorName: 'Cyan', hex: '#0891b2', signal: 'Left Sonar', notes: 'Angled 20–25° outward on left slant' },
      { wireId: 'w-echo', fromPart: 'sensor', fromPin: 'RIGHT TRIG/ECHO', toPart: 'controller', toPin: 'D10 / D11', colorName: 'Rose', hex: '#e11d48', signal: 'Right Sonar', notes: 'Angled 20–25° outward on right slant' },
    ],
    safetyNote: 'Never connect USB while the 7.4V battery powers the Arduino via VIN/5V. Switch battery OFF before uploading code.',
    steps: [
      { title: 'Mount angled sensors on V-nose', detail: 'Tilt left & right HC-SR04 20–25° outward, 2–3 cm above plate so beams do not hit the floor.' },
      { title: 'Wire L298N + 470 µF capacitor', detail: 'Remove ENA/ENB jumpers, wire D5/D6, and bridge L298N 12V/GND with the capacitor (long leg = +).' },
      { title: 'Flash obstacle_avoider.ino (battery OFF)', detail: 'Upload over USB with battery switched OFF, then unplug USB before turning battery ON.' },
      { title: 'Bench-check motor polarity', detail: 'Lift wheels: both should spin forward when clear. Swap a motor’s two wires if reversed.' },
    ],
    code: {
      arduino: `// obstacle_avoider.ino — Dual HC-SR04 + Arduino Uno + L298N
const int ENA = 5, IN1 = 2, IN2 = 3;
const int ENB = 6, IN3 = 4, IN4 = 7;
const int TRIG_L = 8, ECHO_L = 9, TRIG_R = 10, ECHO_R = 11;

const int OBSTACLE_CM = 15, CLEAR_CM = 25;
const int SPEED_FWD = 150, SPEED_BACK = 150, SPEED_TURN = 170;
const int BACK_MS = 180, TURN_MAX_MS = 1200;

int pingCm(int trig, int echo) {
  digitalWrite(trig, LOW); delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long dur = pulseIn(echo, HIGH, 12000);
  return dur == 0 ? 200 : (int)(dur * 0.0343 / 2);
}

void drive(int l, int r) {
  digitalWrite(IN1, l > 0); digitalWrite(IN2, l < 0);
  digitalWrite(IN3, r > 0); digitalWrite(IN4, r < 0);
  analogWrite(ENA, abs(l)); analogWrite(ENB, abs(r));
}

void setup() {
  for (int p = 2; p <= 7; p++) pinMode(p, OUTPUT);
  pinMode(TRIG_L, OUTPUT); pinMode(ECHO_L, INPUT);
  pinMode(TRIG_R, OUTPUT); pinMode(ECHO_R, INPUT);
}

void loop() {
  int dl = pingCm(TRIG_L, ECHO_L); delay(15);
  int dr = pingCm(TRIG_R, ECHO_R);
  if (dl > OBSTACLE_CM && dr > OBSTACLE_CM) {
    drive(SPEED_FWD, SPEED_FWD);
    return;
  }
  delay(20); // Noise confirmation read
  if (pingCm(TRIG_L, ECHO_L) > OBSTACLE_CM && pingCm(TRIG_R, ECHO_R) > OBSTACLE_CM) return;

  drive(0, 0); delay(80);
  drive(-SPEED_BACK, -SPEED_BACK); delay(BACK_MS);
  dl = pingCm(TRIG_L, ECHO_L); dr = pingCm(TRIG_R, ECHO_R);
  bool turnLeft = (dl >= dr);
  unsigned long t0 = millis();
  while (millis() - t0 < TURN_MAX_MS) {
    drive(turnLeft ? -SPEED_TURN : SPEED_TURN, turnLeft ? SPEED_TURN : -SPEED_TURN);
    delay(45);
    if (pingCm(TRIG_L, ECHO_L) > CLEAR_CM && pingCm(TRIG_R, ECHO_R) > CLEAR_CM) break;
  }
  drive(0, 0); delay(60);
}`,
      python: `# Companion Dual-Sonar Decision Simulator
OBSTACLE_CM, CLEAR_CM = 15, 25

def decide(dl, dr):
    if dl > OBSTACLE_CM and dr > OBSTACLE_CM:
        return "DRIVE_FORWARD (150, 150)"
    return f"REVERSE 180ms -> SPIN {'LEFT' if dl >= dr else 'RIGHT'} until > {CLEAR_CM}cm"

for pair in [(45, 50), (12, 38), (42, 10)]:
    print(pair, "->", decide(*pair))`,
      blocks: [
        { type: 'loop', text: 'Repeat forever:', indent: false },
        { type: 'sensor', text: 'Ping Left Sonar, wait 15ms, then Ping Right Sonar', indent: true },
        { type: 'logic', text: 'If both > 15 cm → Drive straight forward!', indent: true },
        { type: 'motion', text: 'Else confirm twice → Stop, Back up 180ms, spin toward clearer side until > 25 cm!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Uploaded Doc', type: 'curriculum', title: 'Obstacle Avoiding Car (2× HC-SR04 v3)', snippet: 'Full wiring, power options (VIN vs USB bank vs L298N 5V), and troubleshooting guide.', url: '#robotics-syllabus', badge: 'PDF Spec' },
    ],
  },

  {
    id: 'esp32cam-surveillance-rover',
    title: 'ESP32-CAM Surveillance Rover',
    domain: 'robotics',
    archetype: 'rover',
    archetypeConfig: { variant: 'esp32cam' },
    gradeRange: '9–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    buildTime: '4–5 hrs',
    costInr: 2150,
    costUsd: 27,
    summary:
      'A Wi-Fi video-streaming rover creating its own "SpyRover" hotspot (192.168.4.1) with dual HTTP servers (port 81 MJPEG stream + port 80 low-lag drive controls).',
    curriculumTags: ['RanchoLabs 14–17 yrs', 'Workbook Project 1', 'Wi-Fi Video + IoT'],
    abilities: [
      'Creates its own Wi-Fi Access Point ("SpyRover") — no router needed.',
      'Streams 320×240 MJPEG video on Port 81 while Port 80 handles hold-to-move arrows.',
      '470 µF capacitor + GPIO12 strapping awareness prevents camera brownout & boot lock.',
      'Works directly from any phone browser over http://192.168.4.1.',
    ],
    components: [
      { partId: 'controller', name: 'AI-Thinker ESP32-CAM (OV2640)', qty: 1, spec: '4 MB PSRAM Wi-Fi camera board', voltage: '5V', costInr: 680 },
      { partId: 'driver', name: 'L298N Motor Driver', qty: 1, spec: 'Keep 5V-EN, ENA & ENB jumpers fitted', voltage: '7.4V', costInr: 190 },
      { partId: 'wheels', name: 'BO Motors + Wheels + Caster', qty: 2, spec: '2WD differential drive', voltage: '6–9V', costInr: 260 },
      { partId: 'battery', name: '2× 18650 Battery Pack (7.4V)', qty: 1, spec: 'Feeds L298N 12V screw', voltage: '7.4V', costInr: 240 },
      { partId: 'cap', name: '470 µF Capacitor (10V+) + MB Shield', qty: 1, spec: 'Across ESP32-CAM 5V & GND', voltage: '5V', costInr: 180 },
      { partId: 'chassis', name: '2WD Acrylic Chassis + Wires', qty: 1, spec: 'Smooth rounded deck', voltage: '—', costInr: 280 },
    ],
    connections: [
      { wireId: 'w-vcc-drv', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: '12V IN', colorName: 'Red', hex: '#dc2626', signal: 'Motor Power', notes: 'L298N 5V-EN jumper powers ESP32-CAM 5V' },
      { wireId: 'w-gnd-drv', fromPart: 'driver', fromPin: '5V / GND', toPart: 'controller', toPin: '5V / GND', colorName: 'Black', hex: '#1f2937', signal: '5V + Cap', notes: 'Place 470 µF cap across ESP32-CAM 5V & GND' },
      { wireId: 'w-in1', fromPart: 'controller', fromPin: 'GPIO14', toPart: 'driver', toPin: 'IN1', colorName: 'Green', hex: '#16a34a', signal: 'Left Fwd', notes: 'Hold-to-move forward' },
      { wireId: 'w-in2', fromPart: 'controller', fromPin: 'GPIO15', toPart: 'driver', toPin: 'IN2', colorName: 'Blue', hex: '#2563eb', signal: 'Left Rev', notes: 'Note: GPIO12–15 share SD pins' },
      { wireId: 'w-in3', fromPart: 'controller', fromPin: 'GPIO13', toPart: 'driver', toPin: 'IN3', colorName: 'Yellow', hex: '#ca8a04', signal: 'Right Fwd', notes: 'Right channel forward' },
      { wireId: 'w-in4', fromPart: 'controller', fromPin: 'GPIO12', toPart: 'driver', toPin: 'IN4', colorName: 'Orange', hex: '#ea580c', signal: 'Right Rev', notes: 'Add 10kΩ to GND if boot fails' },
    ],
    safetyNote: 'Never connect 7.4V battery directly to ESP32-CAM 5V pin. Unplug ESP32-CAM-MB USB programmer before running on battery.',
    steps: [
      { title: 'Flash esp32cam_rover.ino via MB Shield', detail: 'Select "AI Thinker ESP32-CAM" (Huge APP) and upload over Micro-USB data cable.' },
      { title: 'Add 470 µF cap on ESP32-CAM 5V/GND', detail: 'Prevents Wi-Fi video freeze or brownout resets when both motors turn on.' },
      { title: 'Wire GPIO14/15/13/12 to IN1–IN4', detail: 'Keep ENA/ENB and 5V-EN jumpers installed and join all grounds.' },
      { title: 'Join SpyRover Wi-Fi on phone', detail: 'Turn off mobile data, open http://192.168.4.1 (HTTP, not HTTPS), and steer with live video!' },
    ],
    code: {
      arduino: `// esp32cam_rover.ino — AI-Thinker ESP32-CAM + L298N (Port 80 Web + Port 81 Stream)
#include "esp_camera.h"
#include <WiFi.h>
#include "esp_http_server.h"

const char* AP_SSID = "SpyRover";
const char* AP_PASS = "12345678";
#define IN1 14
#define IN2 15
#define IN3 13
#define IN4 12

void motorStop()     { digitalWrite(IN1,0); digitalWrite(IN2,0); digitalWrite(IN3,0); digitalWrite(IN4,0); }
void motorForward()  { digitalWrite(IN1,1); digitalWrite(IN2,0); digitalWrite(IN3,1); digitalWrite(IN4,0); }
void motorBackward() { digitalWrite(IN1,0); digitalWrite(IN2,1); digitalWrite(IN3,0); digitalWrite(IN4,1); }
void motorLeft()     { digitalWrite(IN1,0); digitalWrite(IN2,1); digitalWrite(IN3,1); digitalWrite(IN4,0); }
void motorRight()    { digitalWrite(IN1,1); digitalWrite(IN2,0); digitalWrite(IN3,0); digitalWrite(IN4,1); }

// Dual HTTP server setup: Port 80 serves hold-to-move buttons, Port 81 streams QVGA JPEG (quality 16, 50ms gap)
void setup() {
  Serial.begin(115200);
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  motorStop();
  WiFi.mode(WIFI_AP);
  WiFi.softAP(AP_SSID, AP_PASS, 6, 0, 2);
  WiFi.setSleep(false);
  Serial.println(WiFi.softAPIP()); // http://192.168.4.1
}
void loop() { delay(100); }`,
      python: `# Phone Web UI fetches /go?d=F|B|L|R|S on Port 80 while <img src=":81/stream"> runs in parallel
import urllib.request

def send_rover_cmd(cmd="F", host="192.168.4.1"):
    url = f"http://{host}/go?d={cmd}"
    print("Sending:", url)
    # urllib.request.urlopen(url, timeout=1)`,
      blocks: [
        { type: 'event', text: 'Power ON → ESP32-CAM creates "SpyRover" Wi-Fi hotspot', indent: false },
        { type: 'sensor', text: 'Stream live 320×240 camera frames on Port 81', indent: true },
        { type: 'logic', text: 'When phone button is held (F/B/L/R) → spin motors', indent: true },
        { type: 'motion', text: 'When finger lifts → immediately send STOP (S)!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Robotics Workbook', type: 'curriculum', title: 'Project 1: ESP32-CAM Surveillance Rover', snippet: 'Full esp32cam_rover.ino with dual HTTP servers, GPIO12 boot tips & phone instructions.', url: '#robotics-syllabus', badge: 'Workbook P1' },
    ],
  },

  {
    id: 'microbit-joystick-rover',
    title: 'Joystick Wireless Rover (micro:bit)',
    domain: 'robotics',
    archetype: 'rover',
    archetypeConfig: { variant: 'microbit-joy' },
    gradeRange: '4–8',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    buildTime: '2 hrs',
    costInr: 2250,
    costUsd: 29,
    summary:
      'A wireless 2WD rover driven over micro:bit Radio Group 3 using an ACEBOTT joystick handle sending F/B/L/R/S commands 50 times a second with a 300 ms failsafe.',
    curriculumTags: ['RanchoLabs 7–10 yrs', 'Workbook Project 2', 'MakeCode Python'],
    abilities: [
      'Transmitter reads ACEBOTT joystick P1/P2 with a 200–600 center deadzone.',
      'Sends single-letter commands (F, B, L, R, S) at 50 Hz over Radio Group 3.',
      'Built-in 300 ms failsafe stops motors automatically if handle goes out of range.',
      'Displays directional arrows on handle LED matrix and ready dot on rover.',
    ],
    components: [
      { partId: 'handle', name: 'ACEBOTT Handle + micro:bit (Tx)', qty: 1, spec: 'Analog Joystick P1/P2 + Radio Grp 3', voltage: '3V', costInr: 950 },
      { partId: 'controller', name: 'micro:bit + Extender Board (Rx)', qty: 1, spec: 'Powered by dedicated 2× AAA 3V pack', voltage: '3V', costInr: 650 },
      { partId: 'driver', name: 'L298N Motor Driver', qty: 1, spec: 'Keep ENA, ENB & 5V-EN jumpers fitted', voltage: '7.4V', costInr: 190 },
      { partId: 'wheels', name: '2× DC Gear Motors + Wheels', qty: 2, spec: 'Left (OUT1/2) & Right (OUT3/4)', voltage: '6–7.4V', costInr: 220 },
      { partId: 'battery', name: '7.4V Motor Pack + 3V AAA Pack', qty: 1, spec: 'Separate logic & motor supplies', voltage: '7.4V / 3V', costInr: 240 },
    ],
    connections: [
      { wireId: 'w-vcc-drv', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: '12V screw', colorName: 'Red', hex: '#dc2626', signal: 'Motor Power', notes: 'Leave L298N 5V screw empty' },
      { wireId: 'w-gnd-drv', fromPart: 'controller', fromPin: 'Extender GND', toPart: 'driver', toPin: 'GND screw', colorName: 'Black', hex: '#1f2937', signal: 'Shared GND', notes: 'Mandatory common ground' },
      { wireId: 'w-in1', fromPart: 'controller', fromPin: 'Pin 0', toPart: 'driver', toPin: 'IN1', colorName: 'Green', hex: '#16a34a', signal: 'Left Fwd', notes: 'DigitalPin.P0' },
      { wireId: 'w-in2', fromPart: 'controller', fromPin: 'Pin 2', toPart: 'driver', toPin: 'IN2', colorName: 'Blue', hex: '#2563eb', signal: 'Left Rev', notes: 'DigitalPin.P2' },
      { wireId: 'w-in3', fromPart: 'controller', fromPin: 'Pin 1', toPart: 'driver', toPin: 'IN3', colorName: 'Yellow', hex: '#ca8a04', signal: 'Right Fwd', notes: 'DigitalPin.P1' },
      { wireId: 'w-in4', fromPart: 'controller', fromPin: 'Pin 8', toPart: 'driver', toPin: 'IN4', colorName: 'Orange', hex: '#ea580c', signal: 'Right Rev', notes: 'DigitalPin.P8' },
    ],
    safetyNote: 'Power the rover micro:bit from its own 2× AAA 3V pack, never from the 7.4V motor battery. Join extender GND to L298N GND.',
    steps: [
      { title: 'Flash joystick transmitter to handle', detail: 'Set radio.set_group(3) in MakeCode Python and verify arrows appear as you push the stick.' },
      { title: 'Flash universal receiver to rover', detail: 'Confirm single center LED lights up (led.plot(2, 2)) when powered on.' },
      { title: 'Wire Extender P0/P2/P1/P8 to IN1–IN4', detail: 'Keep ENA, ENB, and 5V-EN jumpers on; connect shared GND.' },
      { title: 'Test with wheels lifted', detail: 'Push forward, back, left, right, then turn off handle to confirm 300 ms failsafe stops wheels.' },
    ],
    code: {
      arduino: `// See Python tab for exact MakeCode Python Transmitter + Universal Receiver code!
// Pin Map (micro:bit Extender -> L298N):
// P0 -> IN1 (Left Fwd)   P2 -> IN2 (Left Rev)
// P1 -> IN3 (Right Fwd)  P8 -> IN4 (Right Rev)
// Radio Group: 3 | Failsafe Timeout: 300 ms`,
      python: `# MakeCode Python — ACEBOTT Joystick Transmitter + Universal Receiver (Radio Group 3)
radio.set_group(3)
TIMEOUT = 300
last_packet = 0
link_ok = False
current_cmd = "S"

def drive(in1, in2, in3, in4):
    pins.digital_write_pin(DigitalPin.P0, in1)
    pins.digital_write_pin(DigitalPin.P2, in2)
    pins.digital_write_pin(DigitalPin.P1, in3)
    pins.digital_write_pin(DigitalPin.P8, in4)

drive(0, 0, 0, 0)
led.plot(2, 2)

def on_received_string(receivedString):
    global last_packet, link_ok, current_cmd
    last_packet = input.running_time()
    link_ok = True
    if receivedString == current_cmd:
        return
    current_cmd = receivedString
    if receivedString == "F":   drive(1, 0, 1, 0)
    elif receivedString == "B": drive(0, 1, 0, 1)
    elif receivedString == "L": drive(0, 1, 1, 0)
    elif receivedString == "R": drive(1, 0, 0, 1)
    else:                       drive(0, 0, 0, 0)

radio.on_received_string(on_received_string)

def on_forever():
    global link_ok, current_cmd
    if link_ok and (input.running_time() - last_packet > TIMEOUT):
        drive(0, 0, 0, 0)
        current_cmd = "S"
        link_ok = False
    basic.pause(20)
basic.forever(on_forever)`,
      blocks: [
        { type: 'event', text: 'Handle & Rover: Set Radio Group = 3', indent: false },
        { type: 'sensor', text: 'Handle reads Joystick X (P1) & Y (P2) every 20 ms', indent: true },
        { type: 'logic', text: 'Send F, B, L, R, or S (center deadzone 200–600)', indent: true },
        { type: 'motion', text: 'Rover sets P0/P2/P1/P8 or stops if 300ms timeout!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Robotics Workbook', type: 'curriculum', title: 'Project 2: Navigation Rover (micro:bit + ACEBOTT)', snippet: 'Includes 50Hz joystick transmitter, universal receiver & radio troubleshooting.', url: '#robotics-syllabus', badge: 'Workbook P2' },
    ],
  },

  {
    id: 'microbit-gesture-tilt-rover',
    title: 'Hand-Gesture Tilt Rover (micro:bit)',
    domain: 'robotics',
    archetype: 'rover',
    archetypeConfig: { variant: 'microbit-gesture' },
    gradeRange: '4–9',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    buildTime: '2 hrs',
    costInr: 2150,
    costUsd: 27,
    summary:
      'Tilt a hand-held micro:bit forward, backward, left, or right to steer a wireless 2WD rover using accelerometer hysteresis (550 enter / 400 exit) on Radio Group 3.',
    curriculumTags: ['RanchoLabs 7–10 yrs', 'Workbook Project 3', 'Accelerometer + Hysteresis'],
    abilities: [
      'Reads X/Y tilt acceleration on a hand-held micro:bit at 50 Hz.',
      'Uses 550 start / 400 stop hysteresis so the rover never flickers near threshold.',
      'Shares the exact same universal_rover_receiver as the Joystick Rover.',
      'Shows live directional arrows on your hand while driving.',
    ],
    components: [
      { partId: 'handle', name: 'micro:bit Sender (Hand-Held)', qty: 1, spec: 'Built-in 3-axis accelerometer + AAA pack', voltage: '3V', costInr: 850 },
      { partId: 'controller', name: 'micro:bit + Extender (Rover Rx)', qty: 1, spec: 'Shared receiver on Radio Group 3', voltage: '3V', costInr: 650 },
      { partId: 'driver', name: 'L298N Motor Driver', qty: 1, spec: 'Pinned to Extender P0, P2, P1, P8', voltage: '7.4V', costInr: 190 },
      { partId: 'wheels', name: '2× DC Gear Motors + Wheels', qty: 2, spec: 'Differential spin steering', voltage: '6–7.4V', costInr: 220 },
      { partId: 'battery', name: '7.4V Li-Ion + 3V AAA Pack', qty: 1, spec: 'Separate motor and logic power', voltage: '7.4V / 3V', costInr: 240 },
    ],
    connections: [
      { wireId: 'w-vcc-drv', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: '12V screw', colorName: 'Red', hex: '#dc2626', signal: 'Motor Power', notes: 'Sender needs zero wiring!' },
      { wireId: 'w-gnd-drv', fromPart: 'controller', fromPin: 'Extender GND', toPart: 'driver', toPin: 'GND screw', colorName: 'Black', hex: '#1f2937', signal: 'Shared GND', notes: 'Required common ground' },
      { wireId: 'w-in1', fromPart: 'controller', fromPin: 'P0 / P2', toPart: 'driver', toPin: 'IN1 / IN2', colorName: 'Green', hex: '#16a34a', signal: 'Left Motor', notes: 'P0 Fwd, P2 Rev' },
      { wireId: 'w-in3', fromPart: 'controller', fromPin: 'P1 / P8', toPart: 'driver', toPin: 'IN3 / IN4', colorName: 'Blue', hex: '#2563eb', signal: 'Right Motor', notes: 'P1 Fwd, P8 Rev' },
    ],
    safetyNote: 'Ensure BOTH sender and receiver use the exact same radio.set_group(3) (old files had group 2 on sender!). Hold sender flat on startup.',
    steps: [
      { title: 'Set both micro:bits to Radio Group 3', detail: 'Use another unique group (e.g., 2) if running next to the Joystick Rover.' },
      { title: 'Flash gesture_rover_transmitter_tilt.py', detail: 'Tilt forward/back/left/right to verify arrows appear cleanly on the hand micro:bit.' },
      { title: 'Flash universal receiver & lift wheels', detail: 'Verify holding flat sends "S" and stops motors smoothly.' },
    ],
    code: {
      arduino: `// See Python tab for exact MakeCode Python Gesture Tilt Transmitter!
// TILT_ENTER = 550, TILT_EXIT = 400 (prevents command jitter)
// Radio Group: 3`,
      python: `# MakeCode Python — Fast Polling Gesture Tilt TRANSMITTER (Radio Group 3)
radio.set_group(3)
TILT_ENTER = 550
TILT_EXIT = 400
last_cmd = "S"

def read_command():
    global last_cmd
    x = input.acceleration(Dimension.X)
    y = input.acceleration(Dimension.Y)
    thresh = TILT_EXIT if last_cmd != "S" else TILT_ENTER
    if abs(x) < thresh and abs(y) < thresh:
        return "S"
    if abs(y) >= abs(x):
        return "F" if y < 0 else "B"
    return "L" if x < 0 else "R"

def on_forever():
    global last_cmd
    cmd = read_command()
    radio.send_string(cmd)
    if cmd != last_cmd:
        last_cmd = cmd
    basic.pause(20)

basic.forever(on_forever)`,
      blocks: [
        { type: 'event', text: 'Hold micro:bit flat → Start Radio Group 3', indent: false },
        { type: 'sensor', text: 'Read Hand Tilt X & Y from Accelerometer', indent: true },
        { type: 'logic', text: 'If tilt > 550 → Send F / B / L / R; if < 400 → Stop (S)', indent: true },
        { type: 'motion', text: 'Rover turns smoothly toward your hand tilt!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Robotics Workbook', type: 'curriculum', title: 'Project 3: Hand-Gesture Tilt Rover', snippet: 'Includes hysteresis filter fix and group 2 → 3 radio mismatch resolution.', url: '#robotics-syllabus', badge: 'Workbook P3' },
    ],
  },

  {
    id: 'robo-soccer-kicker',
    title: 'Robo Soccer Bot (Dual L298N + Kicker)',
    domain: 'robotics',
    archetype: 'soccer',
    gradeRange: '6–10',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    buildTime: '3.5–4 hrs',
    costInr: 2650,
    costUsd: 34,
    summary:
      'Competition soccer robot using two L298N motor drivers — one for agile 2WD driving with speed trim and a second driver firing a 150 ms striker kicker on Red Button press.',
    curriculumTags: ['RanchoLabs 11–13 yrs', 'Workbook Project 4', 'Competition Bot'],
    abilities: [
      'Drives continuously while kicking — kicking never interrupts steering!',
      'Pressing Red Button (P14) strikes forward 150 ms, retracts 150 ms, with 800 ms lockout.',
      'Haptic vibration buzz (80 ms on P12) confirms every kick on the ACEBOTT handle.',
      'Analog LEFT_FWD / RIGHT_FWD speed trim (0–1023) fixes drift.',
    ],
    components: [
      { partId: 'controller', name: 'micro:bit + Extender (Radio Grp 5)', qty: 1, spec: 'Controls both L298N motor drivers', voltage: '3V', costInr: 650 },
      { partId: 'drivers', name: '2× L298N Motor Drivers', qty: 2, spec: 'Driver 1 = Wheels, Driver 2 = Kicker', voltage: '7.5V', costInr: 380 },
      { partId: 'kicker', name: 'Kicker Gear Motor + Striker Blade', qty: 1, spec: 'Wired to Driver 2 OUT1/OUT2 (ENA ON)', voltage: '7.5V', costInr: 320 },
      { partId: 'wheels', name: '2× Drive Motors + Wheels', qty: 2, spec: 'Wired to Driver 1 OUT1–OUT4', voltage: '7.5V', costInr: 240 },
      { partId: 'battery', name: '7.5V Li-Ion + ACEBOTT Handle', qty: 1, spec: 'Feeds both L298N drivers; 3V AAA on uBit', voltage: '7.5V / 3V', costInr: 1060 },
    ],
    connections: [
      { wireId: 'soc-1', fromPart: 'battery', fromPin: '7.5V +', toPart: 'drivers', toPin: '12V (BOTH)', colorName: 'Red', hex: '#dc2626', signal: 'Power', notes: 'Feeds both Navigation & Kicker L298N' },
      { wireId: 'soc-2', fromPart: 'controller', fromPin: 'Extender GND', toPart: 'drivers', toPin: 'GND (BOTH)', colorName: 'Black', hex: '#1f2937', signal: 'Ground', notes: 'All grounds joined together' },
      { wireId: 'soc-3', fromPart: 'controller', fromPin: 'P0/P2/P1/P8', toPart: 'drivers', toPin: 'NAV IN1–IN4', colorName: 'Blue', hex: '#2563eb', signal: 'Drive', notes: 'Wheel control (ENA/ENB jumpers ON)' },
      { wireId: 'soc-4', fromPart: 'controller', fromPin: 'P13 / P14', toPart: 'drivers', toPin: 'KICK IN1/IN2', colorName: 'Green', hex: '#16a34a', signal: 'Kicker', notes: 'Keep ENA jumper ON on Kicker L298N!' },
      { wireId: 'soc-5', fromPart: 'drivers', fromPin: 'KICK OUT1/2', toPart: 'kicker', toPin: 'STRIKER', colorName: 'Orange', hex: '#ea580c', signal: '150ms Pulse', notes: 'Swap wires if striker pulls back first' },
    ],
    safetyNote: 'Test first with kicker wires unplugged, keep fingers clear of striker linkage, and fit the ENA jumper on the Kicker L298N.',
    steps: [
      { title: 'Mount both L298N drivers & join GNDs', detail: 'Leave both 5V screws empty and power micro:bit from its own 3V AAA pack.' },
      { title: 'Wire P0/P2/P1/P8 (Drive) & P13/P14 (Kicker)', detail: 'Confirm ENA jumper is fitted on Kicker L298N so IN1/IN2 work.' },
      { title: 'Flash Radio Group 5 Tx & Rx code', detail: 'Test drive arrows first, then plug kicker motor and verify forward strike → retract.' },
    ],
    code: {
      arduino: `// See Python tab for exact MakeCode Python Robo Soccer Transmitter & Receiver (Group 5)!
// Nav L298N: P0(IN1), P2(IN2), P1(IN3), P8(IN4)
// Kicker L298N: P13(IN1 Strike), P14(IN2 Retract) — ENA jumper ON`,
      python: `# MakeCode Python — Robo Soccer RECEIVER (Radio Group 5, Dual L298N)
radio.set_group(5)
LEFT_FWD = 1023
RIGHT_FWD = 1023
STRIKE_MS, RETRACT_MS, KICK_LOCKOUT, TIMEOUT = 150, 150, 800, 300
last_packet, link_ok, current_cmd, kicking, last_kick = 0, False, "S", False, -1000

def drive(in1, in2, in3, in4):
    pins.analog_write_pin(AnalogPin.P0, LEFT_FWD if in1 else 0)
    pins.digital_write_pin(DigitalPin.P2, in2)
    pins.analog_write_pin(AnalogPin.P1, RIGHT_FWD if in3 else 0)
    pins.digital_write_pin(DigitalPin.P8, in4)

def kicker(a, b):
    pins.digital_write_pin(DigitalPin.P13, a)
    pins.digital_write_pin(DigitalPin.P14, b)

def do_kick():
    global kicking, last_kick
    now = input.running_time()
    if kicking or now - last_kick < KICK_LOCKOUT: return
    kicking = True; last_kick = now
    kicker(1, 0); basic.pause(STRIKE_MS)
    kicker(0, 1); basic.pause(RETRACT_MS)
    kicker(0, 0); kicking = False

def on_received_string(cmd):
    global last_packet, link_ok, current_cmd
    last_packet = input.running_time(); link_ok = True
    if cmd == "K": do_kick(); return
    if cmd == current_cmd: return
    current_cmd = cmd
    if cmd == "F": drive(1,0,1,0)
    elif cmd == "B": drive(0,1,0,1)
    elif cmd == "L": drive(0,1,1,0)
    elif cmd == "R": drive(1,0,0,1)
    else: drive(0,0,0,0)

radio.on_received_string(on_received_string)`,
      blocks: [
        { type: 'event', text: 'Set Handle & Soccer Bot to Radio Group 5', indent: false },
        { type: 'sensor', text: 'Joystick drives F/B/L/R with speed trim (LEFT_FWD / RIGHT_FWD)', indent: true },
        { type: 'logic', text: 'When Red Button (P14) pressed → send one "K" + buzz handle 80ms', indent: true },
        { type: 'motion', text: 'Kicker strikes 150ms, retracts 150ms, locks out 800ms!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Robotics Workbook', type: 'curriculum', title: 'Project 4: Robo Soccer (Dual L298N + Kicker)', snippet: 'Full handle transmitter with P12 vibration feedback and dual-L298N receiver.', url: '#robotics-syllabus', badge: 'Workbook P4' },
    ],
  },

  {
    id: 'huskylens-trisonar-rover',
    title: 'Tri-Sonar + HuskyLens AI Rover',
    domain: 'robotics',
    archetype: 'rover',
    archetypeConfig: { variant: 'huskylens' },
    gradeRange: '9–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    buildTime: '4–5 hrs',
    costInr: 4450,
    costUsd: 56,
    summary:
      '3-layer autonomous AI rover combining three HC-SR04 sensors (front, left 35°, right 35°) as an emergency shield with a HuskyLens I2C vision camera that steers away early from learned color targets.',
    curriculumTags: ['RanchoLabs 14–17 yrs', 'Workbook Project 5', 'AI Vision + Robotics'],
    abilities: [
      'Layer 1 (Ultrasonic Shield): any sensor ≤ 25 cm triggers immediate 400 ms dodge.',
      'Layer 2 (HuskyLens AI): detects learned color blocks > 60px wide and veers away early.',
      'Layer 3 (Cruise): drives straight at PWM 180 when path is clear (even if camera unplugged).',
      '6000 µs fast sonar timeout (~1 m range) keeps reaction loops blazing fast.',
    ],
    components: [
      { partId: 'controller', name: 'Arduino UNO', qty: 1, spec: 'Runs 3-layer Shield + AI + Cruise loop', voltage: '5V / VIN', costInr: 450 },
      { partId: 'huskylens', name: 'HuskyLens AI Vision Camera', qty: 1, spec: 'Set to I2C protocol + Color Recognition', voltage: '5V (A4/A5)', costInr: 2950 },
      { partId: 'sensor', name: '3× HC-SR04 Ultrasonic Sensors', qty: 3, spec: 'Front (D3/D2), Left (A0/A1), Right (A2/A3)', voltage: '5V', costInr: 330 },
      { partId: 'driver', name: 'L298N Motor Driver', qty: 1, spec: 'Remove ENA/ENB jumpers; keep 5V-EN ON', voltage: '7.4V', costInr: 190 },
      { partId: 'wheels', name: '2× DC Gear Motors + Wheels', qty: 2, spec: 'Left & Right differential drive', voltage: '7.4V', costInr: 210 },
      { partId: 'battery', name: '7.4V Li-Ion Battery + Chassis', qty: 1, spec: 'Feeds L298N 12V & Arduino VIN', voltage: '7.4V', costInr: 320 },
    ],
    connections: [
      { wireId: 'w-vcc-drv', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: '12V + VIN', colorName: 'Red', hex: '#dc2626', signal: 'Power', notes: 'Leave L298N 5V screw empty' },
      { wireId: 'w-gnd-drv', fromPart: 'battery', fromPin: 'GND', toPart: 'controller', toPin: 'GND', colorName: 'Black', hex: '#1f2937', signal: 'Ground', notes: 'L298N GND + Battery - + Uno GND' },
      { wireId: 'w-in1', fromPart: 'controller', fromPin: 'D5/D7/D8', toPart: 'driver', toPin: 'ENA/IN1/IN2', colorName: 'Green', hex: '#16a34a', signal: 'Left Motor', notes: 'PWM D5 + IN1/IN2' },
      { wireId: 'w-in3', fromPart: 'controller', fromPin: 'D6/D9/D10', toPart: 'driver', toPin: 'ENB/IN3/IN4', colorName: 'Orange', hex: '#ea580c', signal: 'Right Motor', notes: 'PWM D6 + IN3/IN4' },
      { wireId: 'w-trig', fromPart: 'sensor', fromPin: 'FRONT / L / R', toPart: 'controller', toPin: 'D3-D2 / A0-A3', colorName: 'Cyan', hex: '#0891b2', signal: '3× Sonar', notes: 'Front D3/D2, Left A0/A1, Right A2/A3' },
      { wireId: 'w-sda', fromPart: 'huskylens', fromPin: 'SDA / SCL', toPart: 'controller', toPin: 'A4 / A5', colorName: 'Blue', hex: '#2563eb', signal: 'I2C AI', notes: 'If Uno regulator gets warm, feed Husky 5V from L298N 5V' },
    ],
    safetyNote: 'If the Arduino 5V regulator runs hot under HuskyLens load, move HuskyLens VCC to the L298N 5V screw (with 5V-EN fitted). Unplug USB when on battery.',
    steps: [
      { title: 'Set HuskyLens to I2C & learn a color', detail: 'In HuskyLens menu: Protocol Type = I2C, Algorithm = Color Recognition, press learn button on target.' },
      { title: 'Mount 3× sonars (Front + 35° Left/Right)', detail: 'Angle side sensors 30–45° outward so walls don’t cause false spins.' },
      { title: 'Install HUSKYLENS library & flash code', detail: 'Confirm trigC=3, echoC=2 match your physical wiring!' },
    ],
    code: {
      arduino: `// obstacle_avoidance_rover_huskylens_ultrasonic.ino
#include "HUSKYLENS.h"
#include <Wire.h>
HUSKYLENS huskylens;

const int ENA = 5, IN1 = 7, IN2 = 8, ENB = 6, IN3 = 9, IN4 = 10;
const int trigC = 3, echoC = 2, trigL = A0, echoL = A1, trigR = A2, echoR = A3;
const int speed = 180, hardSafeDist = 25, visualThreatSize = 60;

int fastPing(int trig, int echo) {
  digitalWrite(trig, LOW); delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long d = pulseIn(echo, HIGH, 6000);
  return (d == 0) ? 999 : (d * 0.034 / 2);
}

void setDrive(int l, int r, int pL, int pR) {
  digitalWrite(IN1, l > 0); digitalWrite(IN2, l < 0);
  digitalWrite(IN3, r > 0); digitalWrite(IN4, r < 0);
  analogWrite(ENA, pL); analogWrite(ENB, pR);
}

void setup() {
  Wire.begin();
  for (int p = 5; p <= 10; p++) pinMode(p, OUTPUT);
  pinMode(trigC, OUTPUT); pinMode(echoC, INPUT);
  pinMode(trigL, OUTPUT); pinMode(echoL, INPUT);
  pinMode(trigR, OUTPUT); pinMode(echoR, INPUT);
  unsigned long t0 = millis();
  while (!huskylens.begin(Wire) && (millis() - t0 < 2000)) delay(100);
  huskylens.writeAlgorithm(ALGORITHM_COLOR_RECOGNITION);
}

void loop() {
  int c = fastPing(trigC, echoC), l = fastPing(trigL, echoL), r = fastPing(trigR, echoR);
  if (c <= hardSafeDist || l <= hardSafeDist || r <= hardSafeDist) {
    setDrive(0, 0, 0, 0); delay(150);
    if (l > hardSafeDist && l >= r)      { setDrive(-1, 1, speed, speed); delay(400); }
    else if (r > hardSafeDist && r > l)  { setDrive(1, -1, speed, speed); delay(400); }
    else { setDrive(-1, -1, speed, speed); delay(500); setDrive(1, -1, speed, speed); delay(700); }
    return;
  }
  bool ok = huskylens.request();
  if (ok && huskylens.isLearned() && huskylens.available()) {
    HUSKYLENSResult res = huskylens.read();
    if (res.command == COMMAND_RETURN_BLOCK && res.width > visualThreatSize) {
      if (res.xCenter < 160) setDrive(1, 1, speed, 0); // veerRight
      else                   setDrive(1, 1, 0, speed); // veerLeft
      return;
    }
  }
  setDrive(1, 1, speed, speed); // Cruise
}`,
      python: `# 3-Layer AI + Sonar Arbitration Logic
def arbitrate(dist_c, dist_l, dist_r, block_width=0, block_x=160):
    if min(dist_c, dist_l, dist_r) <= 25:
        return "LAYER_1_SONAR_DODGE"
    if block_width > 60:
        return "LAYER_2_VEER_RIGHT" if block_x < 160 else "LAYER_2_VEER_LEFT"
    return "LAYER_3_CRUISE_180"

print(arbitrate(80, 90, 85, block_width=75, block_x=110))`,
      blocks: [
        { type: 'sensor', text: 'Layer 1 (Always): Check Front, Left & Right Sonars', indent: false },
        { type: 'motion', text: 'If any ≤ 25 cm → Emergency stop & dodge!', indent: true },
        { type: 'sensor', text: 'Layer 2 (AI): Ask HuskyLens if learned color block > 60px', indent: false },
        { type: 'logic', text: 'Veer smoothly left or right before getting close — else cruise!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Robotics Workbook', type: 'curriculum', title: 'Project 5: Obstacle Avoidance Rover (3× Sonar + HuskyLens)', snippet: 'Includes 3-layer sensor fusion code, compile fix, and regulator heat safety tip.', url: '#robotics-syllabus', badge: 'Workbook P5' },
    ],
  },

  {
    id: 'waste-segregation-bin',
    title: 'Automatic Waste Segregation Bin',
    domain: 'robotics',
    archetype: 'sorter',
    gradeRange: '6–12',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    buildTime: '4–5 hrs',
    costInr: 2180,
    costUsd: 28,
    summary:
      'Smart 3-compartment waste sorter using Metal proximity, IR arrival, and Soil Moisture sensors to rotate a circular bin ±120° via stepper motor and drop Metal, Wet, or Dry items through a servo trapdoor.',
    curriculumTags: ['RanchoLabs 11–13 yrs', 'Workbook Project 6', 'Sustainability + Stepper'],
    abilities: [
      'Pre-scans incoming trash at the chute entrance for metal (metalMemory latch).',
      'Beeps 500 ms when IR sensor (D7 LOW) confirms item resting on the trapdoor.',
      'Scans moisture (A0 < 500) for up to 4s to classify Wet vs. Dry waste.',
      'Rotates 28BYJ-48 stepper +682 steps (+120° Metal) or −682 steps (−120° Wet), opens servo 3s, and returns home.',
    ],
    components: [
      { partId: 'controller', name: 'Arduino UNO', qty: 1, spec: 'Built-in Servo + Stepper libraries', voltage: '5V', costInr: 450 },
      { partId: 'base', name: '3-Bin Circular Base + Trapdoor', qty: 1, spec: 'Metal (+120°), Dry (0°), Wet (-120°)', voltage: '—', costInr: 420 },
      { partId: 'stepper', name: '28BYJ-48 Stepper + ULN2003', qty: 1, spec: '2048 steps/rev (D3, D5, D4, D6 order)', voltage: '5V Ext', costInr: 260 },
      { partId: 'trapdoor', name: 'Trapdoor Servo (SG90) + Chute', qty: 1, spec: 'D9 (90° closed, 0° open for 3s)', voltage: '5V Ext', costInr: 140 },
      { partId: 'sensors', name: 'IR + Metal + Moisture + Buzzer', qty: 4, spec: 'D7 IR, D2 Metal, A0 Moisture, D8 Buzzer', voltage: '5V', costInr: 910 },
    ],
    connections: [
      { wireId: 'sr-1', fromPart: 'controller', fromPin: 'D3/D4/D5/D6', toPart: 'stepper', toPin: 'ULN2003 IN1–4', colorName: 'Blue', hex: '#2563eb', signal: 'Stepper', notes: 'Code initializes Stepper(2048, 3, 5, 4, 6)' },
      { wireId: 'sr-2', fromPart: 'controller', fromPin: 'D9 / D8', toPart: 'trapdoor', toPin: 'SERVO / BUZZER', colorName: 'Orange', hex: '#ea580c', signal: 'Actuator', notes: 'D9 Servo (0/90°), D8 Buzzer' },
      { wireId: 'sr-3', fromPart: 'sensors', fromPin: 'D7 / D2 / A0', toPart: 'controller', toPin: 'IR / METAL / MOIST', colorName: 'Green', hex: '#16a34a', signal: '3× Sensors', notes: 'Power servo + ULN2003 from separate 5V supply!' },
    ],
    safetyNote: 'Power the trapdoor servo and ULN2003 stepper from a separate 5V supply (with shared GND). Always start with the DRY bin aligned under the trapdoor.',
    steps: [
      { title: 'Align DRY bin under trapdoor at power-on', detail: 'There is no homing sensor, so position 0° assumes DRY bin starts centered.' },
      { title: 'Wire D3–D6 to ULN2003 & D2/D7/A0 sensors', detail: 'Connect separate 5V supply to servo + ULN2003 and tie its GND to Arduino GND.' },
      { title: 'Calibrate MOISTURE_THRESHOLD & BIN_ANGLE_STEPS', detail: 'Test with known wet vs dry items; adjust 682 steps if compartment alignment drifts.' },
    ],
    code: {
      arduino: `// waste_segregation_sorter.ino — Metal / Wet / Dry Automatic Bin
#include <Servo.h>
#include <Stepper.h>

const int IR_SENSOR_PIN = 7, METAL_SENSOR_PIN = 2, MOISTURE_PIN = A0;
const int SERVO_PIN = 9, BUZZER_PIN = 8;
const int STEPS_PER_REV = 2048, MOISTURE_THRESHOLD = 500;
const int SERVO_CLOSED = 90, SERVO_OPEN = 0, BIN_ANGLE_STEPS = 682;

Stepper circularBase(STEPS_PER_REV, 3, 5, 4, 6);
Servo trapDoorServo;
bool metalMemory = false;

void dropWaste() {
  delay(500);
  trapDoorServo.write(SERVO_OPEN);  delay(3000);
  trapDoorServo.write(SERVO_CLOSED); delay(500);
}

void setup() {
  Serial.begin(9600);
  pinMode(IR_SENSOR_PIN, INPUT); pinMode(METAL_SENSOR_PIN, INPUT);
  pinMode(MOISTURE_PIN, INPUT);  pinMode(BUZZER_PIN, OUTPUT);
  circularBase.setSpeed(10);
  trapDoorServo.attach(SERVO_PIN);
  trapDoorServo.write(SERVO_CLOSED);
}

void loop() {
  if (digitalRead(METAL_SENSOR_PIN) == HIGH) metalMemory = true;
  if (digitalRead(IR_SENSOR_PIN) == LOW) {
    digitalWrite(BUZZER_PIN, HIGH); delay(500); digitalWrite(BUZZER_PIN, LOW);
    if (metalMemory) {
      circularBase.step(BIN_ANGLE_STEPS); dropWaste(); circularBase.step(-BIN_ANGLE_STEPS);
    } else {
      bool isWet = false;
      unsigned long t0 = millis();
      while (millis() - t0 < 4000) {
        if (analogRead(MOISTURE_PIN) < MOISTURE_THRESHOLD) { isWet = true; break; }
      }
      if (isWet) { circularBase.step(-BIN_ANGLE_STEPS); dropWaste(); circularBase.step(BIN_ANGLE_STEPS); }
      else       { dropWaste(); }
    }
    metalMemory = false;
    delay(2000);
  }
}`,
      python: `# Waste Segregation Decision Tree
def classify_waste(metal_detected, min_moisture_raw):
    if metal_detected:
        return "METAL -> Rotate +120° (+682 steps), drop, return"
    if min_moisture_raw < 500:
        return "WET -> Rotate -120° (-682 steps), drop, return"
    return "DRY -> Stay at 0° Home, open trapdoor 3s"

print(classify_waste(False, 360))
print(classify_waste(True, 900))`,
      blocks: [
        { type: 'sensor', text: 'Pre-scan Metal Sensor at entrance → remember metalMemory', indent: false },
        { type: 'event', text: 'When IR sees item on trapdoor → beep 500ms!', indent: false },
        { type: 'logic', text: 'If Metal → turn +120°; Else scan Moisture 4s (<500 = Wet -120°, else Dry 0°)', indent: true },
        { type: 'motion', text: 'Open trapdoor 3s, close, return Home & clear memory!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Robotics Workbook', type: 'curriculum', title: 'Project 6: Automatic Waste Segregation Bin', snippet: 'Full waste_segregation_sorter.ino with pinout, tuning settings, and safety checklist.', url: '#robotics-syllabus', badge: 'Workbook P6' },
    ],
  },
];
