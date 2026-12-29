import { WORKBOOK_PROJECTS } from './workbookProjects.js';
import { MECHANICS_PROJECTS } from './mechanicsModules.js';
import { AI_CURATED_PROJECTS } from './aiModules.js';
import { AERO_PROJECTS } from './aeroModules.js';

export const AGE_GROUPS = ['7–10 yrs', '11–13 yrs', '14–17 yrs'];
export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const GRADE_TIERS = [
  {
    id: 'foundational',
    label: 'Grades 1–5',
    short: 'G1–G5',
    ageGroup: '7–10 yrs',
    min: 1,
    max: 5,
    controller: 'Arduino Uno + Sensor Shield (or micro:bit)',
    codingStyle: 'Visual Blocks & Guided Pseudocode',
    philosophy: 'Focus on safe 5V plug-and-play wiring, cause-and-effect sensing, and simple block logic.',
    defaultLang: 'blocks',
  },
  {
    id: 'middle',
    label: 'Grades 6–8',
    short: 'G6–G8',
    ageGroup: '11–13 yrs',
    min: 6,
    max: 8,
    controller: 'Arduino Uno R3 / Nano',
    codingStyle: 'Arduino C++ Fundamentals',
    philosophy: 'Hands-on breadboard connections, digital/analog pins, conditionals, loops, and sensor calibration.',
    defaultLang: 'arduino',
  },
  {
    id: 'secondary',
    label: 'Grades 9–10',
    short: 'G9–G10',
    ageGroup: '14–17 yrs',
    min: 9,
    max: 10,
    controller: 'Arduino Uno R3 / ESP32 DevKit',
    codingStyle: 'Modular C++ & Intro Python',
    philosophy: 'PWM motor drivers, structured functions, state machines, Wi-Fi telemetry, and CBSE AI (417) integration.',
    defaultLang: 'arduino',
  },
  {
    id: 'senior',
    label: 'Grades 11–12',
    short: 'G11–G12',
    ageGroup: '14–17 yrs',
    min: 11,
    max: 12,
    controller: 'ESP32 / Arduino Mega + Raspberry Pi Option',
    codingStyle: 'Embedded C++ + Python / Edge AI',
    philosophy: 'Sensor fusion, PID control, computer vision, power budgeting, and capstone documentation (CBSE AI 843).',
    defaultLang: 'arduino',
  },
];

export function getGradeTier(grade) {
  const g = Number(grade) || 10;
  return GRADE_TIERS.find((t) => g >= t.min && g <= t.max) || GRADE_TIERS[2];
}

const BASE_PROJECTS = [
  /* ===================== ROBOTICS ===================== */
  {
    id: 'navigation-rover',
    title: 'Autonomous Navigation Rover',
    domain: 'robotics',
    archetype: 'rover',
    archetypeConfig: { variant: 'single-pan' },
    gradeRange: '6–12',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    buildTime: '3–4 hrs',
    costInr: 1850,
    costUsd: 24,
    summary:
      'A 4-wheel differential-drive rover that scans obstacles across a 180° arc using an ultrasonic sensor mounted on a servo, decides the clearest path, and drives around hazards autonomously.',
    curriculumTags: ['Playto Labs Explorer/Innovator', 'CMU Robotics CS-STEM', 'CBSE AI 417/843'],
    abilities: [
      'Measures obstacle distance from 2 cm to 400 cm in real time using acoustic time-of-flight.',
      'Sweeps sensor turret left/right via SG90 servo to compare open clearance before turning.',
      'Drives forward, reverses, and pivots smoothly with independent PWM speed control.',
      'Logs live distance, motor PWM, and steering state over Serial / optional ESP32 Wi-Fi.',
      'Upgradeable (Grades 11–12) with wheel encoders, MPU6050 IMU, and ESP32-CAM vision.',
    ],
    components: [
      { partId: 'chassis', name: '4WD Acrylic Chassis + Stand-offs', qty: 1, spec: 'Double-deck 25×15 cm laser-cut frame', voltage: '—', costInr: 320 },
      { partId: 'controller', name: 'Arduino Uno R3 (ATmega328P)', qty: 1, spec: '5V logic, 14 digital I/O, 6 PWM pins', voltage: '5V / 7–12V Vin', costInr: 450 },
      { partId: 'driver', name: 'L298N Dual H-Bridge Driver', qty: 1, spec: 'Up to 2A/channel, onboard 5V regulator', voltage: '7–12V motor', costInr: 190 },
      { partId: 'wheels', name: 'BO DC Gear Motors + Rubber Wheels', qty: 4, spec: '300 RPM geared shafts, 65mm tread tires', voltage: '6–9V DC', costInr: 360 },
      { partId: 'sensor', name: 'HC-SR04 Ultrasonic Distance Sensor', qty: 1, spec: '40 kHz sonar, ±3 mm accuracy', voltage: '5V', costInr: 110 },
      { partId: 'servo', name: 'SG90 Micro Servo (Pan Bracket)', qty: 1, spec: '180° rotation, 1.8 kg·cm torque', voltage: '5V', costInr: 120 },
      { partId: 'battery', name: '2× 18650 Li-Ion Pack + Switch', qty: 1, spec: '7.4V 2200mAh protected cell holder', voltage: '7.4V', costInr: 240 },
      { partId: 'leds', name: 'Status LEDs + Jumper Wire Set', qty: 1, spec: '3× 5mm LEDs, 220Ω resistors, M-F wires', voltage: '5V', costInr: 60 },
    ],
    connections: [
      { wireId: 'w-vcc-drv', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: '12V IN', colorName: 'Red', hex: '#dc2626', signal: 'Power', notes: 'Main motor power rail through toggle switch' },
      { wireId: 'w-gnd-drv', fromPart: 'battery', fromPin: 'GND', toPart: 'driver', toPin: 'GND', colorName: 'Black', hex: '#1f2937', signal: 'Ground', notes: 'Tie Arduino GND to L298N GND (common ground)' },
      { wireId: 'w-5v-ard', fromPart: 'driver', fromPin: '5V OUT', toPart: 'controller', toPin: '5V', colorName: 'Orange', hex: '#ea580c', signal: '5V Logic', notes: 'Regulated logic supply (keep 5V jumper ON)' },
      { wireId: 'w-ena', fromPart: 'controller', fromPin: 'D5 (PWM)', toPart: 'driver', toPin: 'ENA', colorName: 'Yellow', hex: '#ca8a04', signal: 'PWM', notes: 'Left motor speed control (0–255)' },
      { wireId: 'w-in1', fromPart: 'controller', fromPin: 'D6', toPart: 'driver', toPin: 'IN1', colorName: 'Green', hex: '#16a34a', signal: 'Direction', notes: 'Left motors forward signal' },
      { wireId: 'w-in2', fromPart: 'controller', fromPin: 'D7', toPart: 'driver', toPin: 'IN2', colorName: 'Teal', hex: '#0d9488', signal: 'Direction', notes: 'Left motors reverse signal' },
      { wireId: 'w-in3', fromPart: 'controller', fromPin: 'D8', toPart: 'driver', toPin: 'IN3', colorName: 'Blue', hex: '#2563eb', signal: 'Direction', notes: 'Right motors forward signal' },
      { wireId: 'w-in4', fromPart: 'controller', fromPin: 'D9', toPart: 'driver', toPin: 'IN4', colorName: 'Indigo', hex: '#4f46e5', signal: 'Direction', notes: 'Right motors reverse signal' },
      { wireId: 'w-enb', fromPart: 'controller', fromPin: 'D10 (PWM)', toPart: 'driver', toPin: 'ENB', colorName: 'Amber', hex: '#d97706', signal: 'PWM', notes: 'Right motor speed control (0–255)' },
      { wireId: 'w-trig', fromPart: 'controller', fromPin: 'D11', toPart: 'sensor', toPin: 'TRIG', colorName: 'Cyan', hex: '#0891b2', signal: 'Trigger', notes: '10µs ultrasonic burst trigger pulse' },
      { wireId: 'w-echo', fromPart: 'sensor', fromPin: 'ECHO', toPart: 'controller', toPin: 'D12', colorName: 'Rose', hex: '#e11d48', signal: 'Echo', notes: 'Return pulse width → distance in cm' },
      { wireId: 'w-servo', fromPart: 'controller', fromPin: 'D3 (PWM)', toPart: 'servo', toPin: 'SIG', colorName: 'Gold', hex: '#eab308', signal: 'Servo PWM', notes: '50 Hz pan servo angle command (15°–165°)' },
    ],
    safetyNote:
      'Always wire a common GND between the Arduino and L298N. Never power DC gear motors directly from Arduino 5V pin — back-EMF and stall current can reset or damage the board.',
    steps: [
      { title: 'Mount 4 BO gear motors & wheels', detail: 'Attach motor brackets symmetrically onto the lower chassis deck, verify polarity before closing.' },
      { title: 'Install battery pack & L298N driver', detail: 'Secure the 18650 holder and L298N with brass standoffs. Wire left motors in parallel to OUT1/OUT2, right to OUT3/OUT4.' },
      { title: 'Mount Arduino Uno & common ground', detail: 'Place Arduino on upper deck, connect driver 5V/GND to Arduino 5V/GND, then jumper ENA–ENB & IN1–IN4.' },
      { title: 'Assemble pan servo + HC-SR04 head', detail: 'Center the SG90 at 90° in code first, mount the ultrasonic bracket straight ahead, and wire TRIG (D11), ECHO (D12).' },
      { title: 'Bench-test with wheels lifted', detail: 'Upload firmware, place your hand 15 cm in front of the sonar, and confirm scan → reverse → pivot logic before floor tests.' },
    ],
    code: {
      arduino: `// Autonomous Navigation Rover — Arduino Uno + L298N + HC-SR04 + SG90
#include <Servo.h>

const int ENA = 5, IN1 = 6, IN2 = 7;
const int IN3 = 8, IN4 = 9, ENB = 10;
const int TRIG_PIN = 11, ECHO_PIN = 12, SERVO_PIN = 3;

Servo scanner;
const int SAFE_DIST_CM = 26;
const int DRIVE_SPEED = 175;  // PWM 0-255

long readDistanceCm() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH, 25000);
  if (duration == 0) return 300;
  return duration * 0.0343 / 2;
}

void setMotors(int leftPwm, int rightPwm) {
  digitalWrite(IN1, leftPwm >= 0);
  digitalWrite(IN2, leftPwm < 0);
  digitalWrite(IN3, rightPwm >= 0);
  digitalWrite(IN4, rightPwm < 0);
  analogWrite(ENA, abs(leftPwm));
  analogWrite(ENB, abs(rightPwm));
}

int scanAngle(int deg) {
  scanner.write(deg);
  delay(280);
  return (int)readDistanceCm();
}

void setup() {
  Serial.begin(9600);
  pinMode(ENA, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT); pinMode(ENB, OUTPUT);
  pinMode(TRIG_PIN, OUTPUT); pinMode(ECHO_PIN, INPUT);
  scanner.attach(SERVO_PIN);
  scanner.write(90);
  delay(400);
}

void loop() {
  long frontDist = readDistanceCm();
  Serial.print("DIST:"); Serial.println(frontDist);

  if (frontDist > SAFE_DIST_CM) {
    setMotors(DRIVE_SPEED, DRIVE_SPEED);
  } else {
    setMotors(0, 0);
    delay(150);
    setMotors(-140, -140);
    delay(260);
    setMotors(0, 0);

    int rightClear = scanAngle(30);
    int leftClear  = scanAngle(150);
    scanner.write(90);

    if (leftClear >= rightClear) {
      setMotors(-165, 165);  // Pivot left
    } else {
      setMotors(165, -165);  // Pivot right
    }
    delay(420);
  }
  delay(40);
}`,
      python: `# Companion MicroPython / ESP32-grade Navigation Rover Controller
from machine import Pin, PWM, time_pulse_us
import time

trig = Pin(11, Pin.OUT)
echo = Pin(12, Pin.IN)
ena = PWM(Pin(5), freq=1000)
enb = PWM(Pin(10), freq=1000)
in1, in2 = Pin(6, Pin.OUT), Pin(7, Pin.OUT)
in3, in4 = Pin(8, Pin.OUT), Pin(9, Pin.OUT)
servo = PWM(Pin(3), freq=50)

SAFE_DIST_CM = 26

def set_servo(angle):
    duty = int(26 + (angle / 180) * 102)
    servo.duty(duty)
    time.sleep_ms(260)

def distance_cm():
    trig.off(); time.sleep_us(2)
    trig.on(); time.sleep_us(10); trig.off()
    dur = time_pulse_us(echo, 1, 25000)
    return 300 if dur < 0 else (dur * 0.0343) / 2

def drive(left, right):
    in1.value(left >= 0); in2.value(left < 0)
    in3.value(right >= 0); in4.value(right < 0)
    ena.duty(min(1023, abs(left)))
    enb.duty(min(1023, abs(right)))

set_servo(90)
while True:
    d = distance_cm()
    if d > SAFE_DIST_CM:
        drive(700, 700)
    else:
        drive(-520, -520); time.sleep_ms(240)
        set_servo(30);  right_d = distance_cm()
        set_servo(150); left_d = distance_cm()
        set_servo(90)
        drive(-650, 650) if left_d >= right_d else drive(650, -650)
        time.sleep_ms(400)
    time.sleep_ms(40)`,
      blocks: [
        { type: 'event', text: 'When Rover Power Switch is turned ON', indent: false },
        { type: 'motion', text: 'Center ultrasonic head servo to 90°', indent: false },
        { type: 'loop', text: 'Repeat forever:', indent: false },
        { type: 'sensor', text: 'Measure front distance with Ultrasonic Sensor (cm)', indent: true },
        { type: 'logic', text: 'If distance > 26 cm → Drive Forward at medium speed', indent: true },
        { type: 'logic', text: 'Else (Obstacle spotted!):', indent: true },
        { type: 'motion', text: 'Stop, back up slightly, look Left (150°) and Right (30°)', indent: true },
        { type: 'motion', text: 'Turn toward the side with more open space!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Arduino Docs', type: 'reference', title: 'HC-SR04 Ultrasonic Sensor & L298N Motor Control', snippet: 'Standard PWM H-bridge wiring guide and pulseIn() acoustic ranging formula for student robots.', url: 'https://docs.arduino.cc/', badge: 'Official' },
      { source: 'Playto Labs', type: 'curriculum', title: 'Robotics Systems Thinking Curriculum', snippet: 'Sense–Think–Act decomposition for autonomous mobile robots using ultrasonic scanning.', url: 'https://www.playtolabs.com/robotics-online-classes-for-kids', badge: 'Syllabus' },
    ],
  },

  {
    id: 'robotic-arm-4dof',
    title: '4-DOF Smart Robotic Arm',
    domain: 'robotics',
    archetype: 'arm',
    gradeRange: '7–12',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    buildTime: '4–5 hrs',
    costInr: 2350,
    costUsd: 30,
    summary:
      'An articulated 4-degree-of-freedom desktop manipulator with rotating base, shoulder, elbow, and parallel gripper claw controlled by analog joysticks or automated pick-and-place sequences.',
    curriculumTags: ['Playto Labs Engineering Design', 'Kinematics & Torque', 'CBSE Robotics'],
    abilities: [
      '4 independent axes: waist pan, shoulder lift, elbow reach, and gripper open/close.',
      'Smooth eased servo trajectories prevent jerky mechanical backlash.',
      'Records and replays pick-and-place waypoint sequences from Serial commands.',
      'Teachable inverse-kinematics extension for Grades 11–12 trigonometry & CS.',
    ],
    components: [
      { partId: 'base', name: 'Turntable Base + Acrylic Arm Links', qty: 1, spec: 'Laser-cut 4-DOF mechanical kit + bearings', voltage: '—', costInr: 680 },
      { partId: 'controller', name: 'Arduino Uno R3', qty: 1, spec: '4× PWM channels + 2× ADC joystick inputs', voltage: '5V', costInr: 450 },
      { partId: 'servos', name: 'SG90 / MG90S Metal-Gear Servos', qty: 4, spec: 'Base, shoulder, elbow, gripper actuators', voltage: '5V (2A ext)', costInr: 720 },
      { partId: 'joystick', name: 'Dual-Axis Joystick Control Box', qty: 1, spec: '2× potentiometers + tactile button', voltage: '5V', costInr: 210 },
      { partId: 'power', name: '5V 3A External Regulated Supply', qty: 1, spec: 'Prevents Arduino brown-out under load', voltage: '5V DC', costInr: 290 },
    ],
    connections: [
      { wireId: 'arm-vcc', fromPart: 'power', fromPin: '5V +', toPart: 'servos', toPin: 'V+ RAIL', colorName: 'Red', hex: '#dc2626', signal: 'Power', notes: 'Feed all 4 servos from external 5V 3A rail' },
      { wireId: 'arm-gnd', fromPart: 'power', fromPin: 'GND', toPart: 'controller', toPin: 'GND', colorName: 'Black', hex: '#1f2937', signal: 'Ground', notes: 'Shared reference ground between supply & Uno' },
      { wireId: 'arm-s1', fromPart: 'controller', fromPin: 'D3', toPart: 'servos', toPin: 'BASE SIG', colorName: 'Orange', hex: '#ea580c', signal: 'PWM', notes: 'Waist rotation 0°–180°' },
      { wireId: 'arm-s2', fromPart: 'controller', fromPin: 'D5', toPart: 'servos', toPin: 'SHLD SIG', colorName: 'Yellow', hex: '#ca8a04', signal: 'PWM', notes: 'Shoulder pitch angle' },
      { wireId: 'arm-s3', fromPart: 'controller', fromPin: 'D6', toPart: 'servos', toPin: 'ELBW SIG', colorName: 'Green', hex: '#16a34a', signal: 'PWM', notes: 'Elbow reach angle' },
      { wireId: 'arm-s4', fromPart: 'controller', fromPin: 'D9', toPart: 'servos', toPin: 'GRIP SIG', colorName: 'Blue', hex: '#2563eb', signal: 'PWM', notes: 'Gripper claw close/open' },
      { wireId: 'arm-jx', fromPart: 'joystick', fromPin: 'VRx / VRy', toPart: 'controller', toPin: 'A0 / A1', colorName: 'Teal', hex: '#0d9488', signal: 'Analog', notes: 'Maps joystick angle to smooth target delta' },
    ],
    safetyNote: 'Never power 4 servos simultaneously from USB 5V — stall current exceeds 2.5A. Use an external 5V 3A supply with common GND.',
    steps: [
      { title: 'Zero all 4 servos to 90°', detail: 'Upload a centering sketch so every servo horn bolts on at mid-travel.' },
      { title: 'Assemble base, shoulder & elbow links', detail: 'Tighten locknuts snugly without binding acrylic joints.' },
      { title: 'Attach parallel gripper jaws', detail: 'Verify open/close limits (40°–125°) so servo does not stall against the frame.' },
      { title: 'Wire external 5V rail & signal pins', detail: 'Tie servo grounds and power supply ground to Arduino GND.' },
      { title: 'Run pick-and-place routine', detail: 'Test waypoint playback at slow speed (15–20 ms per degree) before increasing payload.' },
    ],
    code: {
      arduino: `#include <Servo.h>
Servo baseS, shldS, elbwS, gripS;
int cur[4] = {90, 95, 80, 60};

void moveSmooth(int b, int s, int e, int g, int stepDelay = 15) {
  int tgt[4] = {b, s, e, g};
  bool moving = true;
  while (moving) {
    moving = false;
    for (int i = 0; i < 4; i++) {
      if (cur[i] != tgt[i]) {
        cur[i] += (tgt[i] > cur[i]) ? 1 : -1;
        moving = true;
      }
    }
    baseS.write(cur[0]); shldS.write(cur[1]);
    elbwS.write(cur[2]); gripS.write(cur[3]);
    delay(stepDelay);
  }
}

void setup() {
  baseS.attach(3); shldS.attach(5);
  elbwS.attach(6); gripS.attach(9);
  moveSmooth(90, 95, 80, 60);
}

void loop() {
  moveSmooth(40, 120, 55, 45);   // Reach pick station
  moveSmooth(40, 120, 55, 118);  // Close gripper
  moveSmooth(90, 75, 90, 118);   // Lift clear
  moveSmooth(140, 115, 65, 118); // Move to drop zone
  moveSmooth(140, 115, 65, 45);  // Release object
  delay(800);
}`,
      python: `# Serial waypoint commander for Arduino 4-DOF arm
import time, math

def inverse_kinematics_2link(x, y, l1=11.0, l2=10.5):
    r2 = x*x + y*y
    cos_q2 = max(-1.0, min(1.0, (r2 - l1*l1 - l2*l2) / (2 * l1 * l2)))
    q2 = math.acos(cos_q2)
    q1 = math.atan2(y, x) - math.atan2(l2 * math.sin(q2), l1 + l2 * math.cos(q2))
    return round(math.degrees(q1)), round(math.degrees(q2))

print("Pick target (12, 8) -> shoulder/elbow:", inverse_kinematics_2link(12, 8))`,
      blocks: [
        { type: 'event', text: 'When Arm Starts → Move all 4 joints to Home (90°)', indent: false },
        { type: 'loop', text: 'Repeat Pick & Place:', indent: false },
        { type: 'motion', text: 'Rotate Base to Left Zone (40°) & lower Shoulder', indent: true },
        { type: 'motion', text: 'Close Gripper Claw to grab block', indent: true },
        { type: 'motion', text: 'Lift safely, swing Base to Right Zone (140°)', indent: true },
        { type: 'motion', text: 'Open Gripper Claw & wait 1 second', indent: true },
      ],
    },
    defaultSources: [
      { source: 'CMU Robotics', type: 'curriculum', title: 'Articulated Manipulators & Servo Control', snippet: 'Joint-space vs. task-space movement principles for classroom robotic arms.', url: 'https://www.cmu.edu/roboticsacademy/', badge: 'University' },
    ],
  },

  {
    id: 'line-follower-bot',
    title: 'PID Line Follower Robot',
    domain: 'robotics',
    archetype: 'rover',
    gradeRange: '5–10',
    ageGroup: '11–13 yrs',
    level: 'Beginner',
    difficulty: 'Beginner–Int',
    buildTime: '2–3 hrs',
    costInr: 1350,
    costUsd: 17,
    summary:
      'High-speed autonomous track follower using dual/5-channel infrared reflectance sensors to trace dark paths around curves using proportional-derivative correction.',
    curriculumTags: ['Playto Labs Competition Track', 'Techradiance Class 6–8'],
    abilities: [
      'Detects black-vs-white floor contrast using infrared emitter/photodiode pairs.',
      'Smooth corner tracking via tunable PID steering gains (Kp, Kd).',
      'Handles intersections and stop bars cleanly for school robotics competitions.',
    ],
    components: [
      { partId: 'chassis', name: 'Lightweight 2WD/4WD Chassis', qty: 1, spec: 'Compact low-inertia deck', voltage: '—', costInr: 280 },
      { partId: 'controller', name: 'Arduino Nano / Uno R3', qty: 1, spec: 'Fast loop timing for PID control', voltage: '5V', costInr: 380 },
      { partId: 'sensor', name: '5-Channel IR Sensor Array', qty: 1, spec: 'TCRT5000 digital/analog outputs', voltage: '5V', costInr: 180 },
      { partId: 'driver', name: 'TB6612FNG / L298N Motor Driver', qty: 1, spec: 'Dual channel PWM driver', voltage: '6–12V', costInr: 190 },
      { partId: 'wheels', name: 'High-Grip Wheels + Gear Motors', qty: 4, spec: '300 RPM matched gearboxes', voltage: '6V', costInr: 220 },
      { partId: 'battery', name: 'Li-Ion 2S Battery Pack', qty: 1, spec: '7.4V compact mount', voltage: '7.4V', costInr: 100 },
    ],
    connections: [
      { wireId: 'lf-1', fromPart: 'sensor', fromPin: 'S1–S5', toPart: 'controller', toPin: 'A0–A4', colorName: 'Green', hex: '#16a34a', signal: 'Reflectance', notes: 'Read weighted line position error' },
      { wireId: 'lf-2', fromPart: 'controller', fromPin: 'D5 / D10', toPart: 'driver', toPin: 'ENA / ENB', colorName: 'Yellow', hex: '#ca8a04', signal: 'PWM', notes: 'Left/right differential speed trim' },
      { wireId: 'lf-3', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: 'VM', colorName: 'Red', hex: '#dc2626', signal: 'Power', notes: 'Dedicated motor supply' },
    ],
    safetyNote: 'Mount IR sensors 4–8 mm above the track floor and shield them from direct sunlight to avoid false readings.',
    steps: [
      { title: 'Mount IR bar low across the front', detail: 'Keep all emitters parallel ~6 mm from the matte black electrical tape track.' },
      { title: 'Calibrate white vs. black threshold', detail: 'Print Serial values and tune potentiometers until indicator LEDs toggle cleanly.' },
      { title: 'Tune Kp first, then Kd', detail: 'Set Kd=0, raise Kp until it follows smoothly, then add Kd to damp wobble on straights.' },
    ],
    code: {
      arduino: `// Proportional Line Follower (3/5-sensor error weighting)
const int S_L = A0, S_C = A1, S_R = A2;
const int ENA = 5, ENB = 10, IN1 = 6, IN2 = 7, IN3 = 8, IN4 = 9;
float Kp = 48.0, Kd = 22.0, lastErr = 0;

void setup() {
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT);
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
}

void loop() {
  int l = analogRead(S_L) > 500 ? -1 : 0;
  int r = analogRead(S_R) > 500 ?  1 : 0;
  float err = (l + r);
  float corr = Kp * err + Kd * (err - lastErr);
  lastErr = err;
  analogWrite(ENA, constrain(155 + corr, 0, 255));
  analogWrite(ENB, constrain(155 - corr, 0, 255));
}`,
      python: `# PID computation demo for Line Follower tuning
def pid_step(error, last_error, kp=48, kd=22, base=155):
    output = kp * error + kd * (error - last_error)
    left = max(0, min(255, int(base + output)))
    right = max(0, min(255, int(base - output)))
    return left, right

print(pid_step(-1, 0))  # Line drifted left -> slow right or steer left`,
      blocks: [
        { type: 'loop', text: 'Forever read Left, Center & Right IR Sensors:', indent: false },
        { type: 'logic', text: 'If Center sees black line → Drive Straight', indent: true },
        { type: 'logic', text: 'If Left sees black line → Pivot slightly Left', indent: true },
        { type: 'logic', text: 'If Right sees black line → Pivot slightly Right', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Playto Labs', type: 'curriculum', title: 'Sensors & Competition Line-Following Logic', snippet: 'Differential steering and IR reflectance calibration for student competitions.', url: 'https://www.playtolabs.com/', badge: 'Lab Guide' },
    ],
  },

  {
    id: 'autonomous-drone',
    title: 'Indoor Quadcopter Drone Lab',
    domain: 'robotics',
    archetype: 'drone',
    gradeRange: '10–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Advanced',
    buildTime: '6–8 hrs',
    costInr: 4950,
    costUsd: 62,
    summary:
      'An X-frame brushless educational quadcopter integrating an ESP32/flight controller, 6-axis IMU stabilization, downward altitude sonar, and safety prop guards.',
    curriculumTags: ['IHFC Drone Tech', 'CBSE Senior STEM', 'Playto Labs Capstone'],
    abilities: [
      'Counter-rotating CW/CCW brushless motors cancel yaw reaction torque.',
      'IMU + PID loop maintains level hover against gusts at 400 Hz update rate.',
      'Downward ultrasonic/ToF sensor assists stable indoor altitude hold.',
      'Emergency disarm cutoff on tilt > 60° or lost radio heartbeat.',
    ],
    components: [
      { partId: 'frame', name: '220mm X-Frame + Prop Guards', qty: 1, spec: 'Lightweight carbon/glass composite', voltage: '—', costInr: 950 },
      { partId: 'controller', name: 'ESP32 / F4 Flight Controller + IMU', qty: 1, spec: 'MPU6050 gyro+accel, 4× PWM ESC outs', voltage: '5V BEC', costInr: 1200 },
      { partId: 'motors', name: 'Brushless Motors (2× CW, 2× CCW)', qty: 4, spec: '1806/2204 2300KV + 5-inch props', voltage: '11.1V 3S', costInr: 1850 },
      { partId: 'sensor', name: 'VL53L0X / Ultrasonic Alt Sensor', qty: 1, spec: 'Downward ground clearance hold', voltage: '5V', costInr: 250 },
      { partId: 'battery', name: '3S LiPo Battery 11.1V 1500mAh', qty: 1, spec: 'High-discharge 35C pack + XT60', voltage: '11.1V', costInr: 700 },
    ],
    connections: [
      { wireId: 'dr-1', fromPart: 'battery', fromPin: '11.1V +', toPart: 'motors', toPin: 'ESC BUS', colorName: 'Red', hex: '#dc2626', signal: 'High Power', notes: 'Through XT60 power distribution board' },
      { wireId: 'dr-2', fromPart: 'controller', fromPin: 'M1–M4', toPart: 'motors', toPin: 'ESC PWM', colorName: 'Yellow', hex: '#ca8a04', signal: 'PWM 400Hz', notes: 'Individual thrust mixing matrix' },
      { wireId: 'dr-3', fromPart: 'sensor', fromPin: 'SDA/SCL', toPart: 'controller', toPin: 'I2C', colorName: 'Blue', hex: '#2563eb', signal: 'I2C', notes: 'Real-time ground altitude measurement' },
    ],
    safetyNote: 'ALWAYS remove propellers during desk debugging, ESC calibration, and PID bench testing. Operate only in netted indoor spaces with eye protection.',
    steps: [
      { title: 'Verify motor spin direction (props OFF)', detail: 'Confirm diagonal motors spin opposite directions (M1/M3 CW, M2/M4 CCW).' },
      { title: 'Calibrate IMU level horizon', detail: 'Rest quadcopter on a flat bubble-leveled surface during accelerometer calibration.' },
      { title: 'Configure kill-switch arming', detail: 'Ensure throttle defaults to zero and link-loss triggers immediate disarm.' },
      { title: 'Perform tethered hover test', detail: 'Only after guards are locked, gently verify roll/pitch stabilization before free flight.' },
    ],
    code: {
      arduino: `// Simplified Quadcopter X-Mix PID Hover Kernel (bench concept)
struct PidState { float kp, ki, kd, integral, prevErr; };
PidState rollPid = {1.3, 0.02, 0.45, 0, 0};

float computePid(PidState &p, float setpoint, float measured, float dt) {
  float err = setpoint - measured;
  p.integral = constrain(p.integral + err * dt, -40, 40);
  float deriv = (err - p.prevErr) / max(dt, 0.001f);
  p.prevErr = err;
  return p.kp * err + p.ki * p.integral + p.kd * deriv;
}

void mixQuadX(float thr, float roll, float pitch, float yaw, int out[4]) {
  out[0] = constrain(thr + pitch + roll - yaw, 1000, 2000); // Front-Left
  out[1] = constrain(thr + pitch - roll + yaw, 1000, 2000); // Front-Right
  out[2] = constrain(thr - pitch - roll - yaw, 1000, 2000); // Rear-Right
  out[3] = constrain(thr - pitch + roll + yaw, 1000, 2000); // Rear-Left
}`,
      python: `# Quadcopter X-frame motor mixer simulation
def mix_motors(throttle, roll=0, pitch=0, yaw=0):
    fl = throttle + pitch + roll - yaw
    fr = throttle + pitch - roll + yaw
    rr = throttle - pitch - roll - yaw
    rl = throttle - pitch + roll + yaw
    return {"FL": fl, "FR": fr, "RR": rr, "RL": rl}

print("Hover:", mix_motors(1450))
print("Bank Right:", mix_motors(1450, roll=60))`,
      blocks: [
        { type: 'event', text: 'Pre-flight Check: Props clear, Battery OK, Level flat', indent: false },
        { type: 'sensor', text: 'Read IMU tilt angle (Roll, Pitch, Yaw)', indent: false },
        { type: 'logic', text: 'If tilted right → boost Right motors slightly to level out', indent: true },
        { type: 'sensor', text: 'Read Ground Altitude sensor to keep steady hover height', indent: false },
        { type: 'motion', text: 'If safety switch flipped → immediately cut all motors!', indent: false },
      ],
    },
    defaultSources: [
      { source: 'IHFC Robotics', type: 'curriculum', title: 'Drone Configurations & Flight Stability', snippet: 'Mechanical frame layouts, ESC power safety, and quadcopter aerodynamics.', url: 'https://www.ihfc.co.in/professionals/', badge: 'Course' },
    ],
  },

  /* ===================== AI / ML ===================== */
  {
    id: 'ai-vision-station',
    title: 'AI Edge Vision Classifier Station',
    domain: 'ai',
    archetype: 'camera',
    gradeRange: '9–12',
    ageGroup: '14–17 yrs',
    level: 'Advanced',
    difficulty: 'Intermediate–Adv',
    buildTime: '4–5 hrs',
    costInr: 3150,
    costUsd: 39,
    summary:
      'A pan-tilt smart camera turret running lightweight computer vision models to identify objects, faces, masks, or waste categories and display live confidence scores on an OLED screen.',
    curriculumTags: ['CBSE AI (417/843) "Making Machines See"', 'MIT Beaver Works style', 'Edge AI'],
    abilities: [
      'Captures live video frames and runs quantized MobileNet/YOLO inference on-device.',
      'Tracks detected targets smoothly using dual pan-tilt SG90 servos.',
      'Displays predicted class label, confidence %, and FPS on onboard SSD1306 OLED.',
      'Exports labeled training snapshots for Teachable Machine or Python OpenCV labs.',
    ],
    components: [
      { partId: 'sbc', name: 'ESP32-CAM / Raspberry Pi Zero 2 W', qty: 1, spec: 'OV2640 2MP camera + Wi-Fi edge processor', voltage: '5V', costInr: 1450 },
      { partId: 'gimbal', name: 'Pan-Tilt 2-Axis Servo Gimbal', qty: 1, spec: '2× SG90 micro servos + nylon brackets', voltage: '5V', costInr: 390 },
      { partId: 'oled', name: '0.96" I2C OLED Display (SSD1306)', qty: 1, spec: '128×64 crisp readout', voltage: '3.3–5V', costInr: 220 },
      { partId: 'ring', name: 'RGB LED Ring Light (WS2812)', qty: 1, spec: 'Consistent illumination for CV accuracy', voltage: '5V', costInr: 280 },
      { partId: 'base', name: 'Lab Stand Base + FTDI/Power Dock', qty: 1, spec: 'Weighted acrylic mount + 5V 2A USB', voltage: '5V', costInr: 810 },
    ],
    connections: [
      { wireId: 'cam-1', fromPart: 'sbc', fromPin: 'GPIO14/15', toPart: 'oled', toPin: 'SCL/SDA', colorName: 'Blue', hex: '#2563eb', signal: 'I2C', notes: 'Displays top class label & confidence %' },
      { wireId: 'cam-2', fromPart: 'sbc', fromPin: 'GPIO12/13', toPart: 'gimbal', toPin: 'PAN/TILT', colorName: 'Orange', hex: '#ea580c', signal: 'Servo PWM', notes: 'Tracks bounding box center offset' },
      { wireId: 'cam-3', fromPart: 'base', fromPin: '5V 2A', toPart: 'ring', toPin: 'VCC/DIN', colorName: 'Red', hex: '#dc2626', signal: 'Power + Data', notes: 'Even lighting improves model precision' },
    ],
    safetyNote: 'Obtain classroom consent before capturing student faces and run inference locally on-device to preserve student privacy.',
    steps: [
      { title: 'Mount camera securely on pan-tilt bracket', detail: 'Route ribbon cable with slack so panning never pinches the connector.' },
      { title: 'Flash camera web-stream or Python OpenCV', detail: 'Verify sharp focus and steady frame rate before loading ML weights.' },
      { title: 'Collect balanced dataset (3+ classes)', detail: 'Shoot 40+ varied angles per object (e.g., Recyclable, Plastic, Organic).' },
      { title: 'Connect OLED readout & servo tracking', detail: 'Map horizontal error (cx - frame_width/2) into gentle pan angle updates.' },
    ],
    code: {
      arduino: `// ESP32-CAM + Pan Servo Target Status Stub (Edge Impulse / Serial link)
#include <Wire.h>
#include <ESP32Servo.h>

Servo panServo;
int panAngle = 90;

void setup() {
  Serial.begin(115200);
  panServo.attach(12);
  panServo.write(panAngle);
  Serial.println("AI Vision Station Ready — listening for: LABEL,CONF,DX");
}

void loop() {
  if (Serial.available()) {
    String line = Serial.readStringUntil('\\n');
    int c1 = line.indexOf(','), c2 = line.lastIndexOf(',');
    if (c1 > 0 && c2 > c1) {
      String label = line.substring(0, c1);
      float dx = line.substring(c2 + 1).toFloat();
      panAngle = constrain(panAngle - (int)(dx * 8), 20, 160);
      panServo.write(panAngle);
      Serial.println("Tracking: " + label + " @ " + String(panAngle) + " deg");
    }
  }
}`,
      python: `# OpenCV + Lightweight MobileNet/Color Classifier (CBSE AI 843)
import cv2
import numpy as np

cap = cv2.VideoCapture(0)
while True:
    ret, frame = cap.read()
    if not ret:
        break
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    # Example target mask (blue classroom marker)
    mask = cv2.inRange(hsv, np.array([98, 90, 60]), np.array([130, 255, 255]))
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if contours:
        c = max(contours, key=cv2.contourArea)
        if cv2.contourArea(c) > 900:
            x, y, w, h = cv2.boundingRect(c)
            dx = ((x + w / 2) / frame.shape[1]) - 0.5
            print(f"Target offset dx={dx:+.2f}")
            cv2.rectangle(frame, (x, y), (x + w, y + h), (30, 95, 214), 2)
    cv2.imshow("AI Vision Lab", frame)
    if cv2.waitKey(1) & 0xFF == ord("q"):
        break
cap.release()
cv2.destroyAllWindows()`,
      blocks: [
        { type: 'event', text: 'Start AI Camera & load trained Model', indent: false },
        { type: 'loop', text: 'For every video frame:', indent: false },
        { type: 'sensor', text: 'Look for known object & compute Confidence %', indent: true },
        { type: 'logic', text: 'If confidence > 75% → show label on OLED screen', indent: true },
        { type: 'motion', text: 'Rotate pan servo smoothly to keep object centered!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'CBSE Academic', type: 'curriculum', title: 'AI Class XII (Code 843) — Making Machines See', snippet: 'Computer vision pipeline: image acquisition, feature extraction, neural networks & evaluation.', url: 'https://cbseacademic.nic.in/ai.html', badge: 'Syllabus' },
    ],
  },

  {
    id: 'smart-traffic-ai',
    title: 'Smart Density Traffic Controller',
    domain: 'ai',
    archetype: 'traffic',
    gradeRange: '4–10',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner–Int',
    buildTime: '2–3 hrs',
    costInr: 1290,
    costUsd: 16,
    summary:
      'An intelligent city intersection model that measures vehicle queue counts across perpendicular lanes using IR sensors and dynamically adjusts green-light durations to reduce wait times.',
    curriculumTags: ['Playto Labs Smart Cities', 'CBSE AI 417 Problem Scoping', 'STEM Exhibition'],
    abilities: [
      'Counts vehicle density on North–South vs. East–West lanes continuously.',
      'Replaces fixed dumb timers with adaptive green signal intervals (4s–12s).',
      'Triggers pedestrian crossing LED & piezo buzzer alert safely between cycles.',
      'Upgradeable (Grades 9–12) to webcam vehicle counting with OpenCV.',
    ],
    components: [
      { partId: 'road', name: 'Intersection Baseplate + Twin Poles', qty: 1, spec: 'Printed lane layout with 2 traffic heads', voltage: '—', costInr: 340 },
      { partId: 'controller', name: 'Arduino Uno R3', qty: 1, spec: 'Controls 6 signal LEDs + sensor inputs', voltage: '5V', costInr: 450 },
      { partId: 'lights', name: 'Traffic LED Modules (R/Y/G ×2)', qty: 2, spec: 'High-visibility 5mm LEDs w/ 220Ω', voltage: '5V', costInr: 140 },
      { partId: 'sensors', name: 'IR Obstacle Vehicle Detectors', qty: 2, spec: 'Mounted on Lane A & Lane B approaches', voltage: '5V', costInr: 180 },
      { partId: 'display', name: 'Countdown OLED + Piezo Buzzer', qty: 1, spec: 'Walk signal timer & chime', voltage: '5V', costInr: 180 },
    ],
    connections: [
      { wireId: 'tr-1', fromPart: 'controller', fromPin: 'D2/D3/D4', toPart: 'lights', toPin: 'LANE A R/Y/G', colorName: 'Red', hex: '#dc2626', signal: 'Digital Out', notes: 'North–South signal LEDs' },
      { wireId: 'tr-2', fromPart: 'controller', fromPin: 'D5/D6/D7', toPart: 'lights', toPin: 'LANE B R/Y/G', colorName: 'Amber', hex: '#d97706', signal: 'Digital Out', notes: 'East–West signal LEDs' },
      { wireId: 'tr-3', fromPart: 'sensors', fromPin: 'OUT A / B', toPart: 'controller', toPin: 'D8 / D9', colorName: 'Teal', hex: '#0d9488', signal: 'Digital In', notes: 'LOW when vehicle waits in queue' },
    ],
    safetyNote: 'Use 220Ω current-limiting resistors on bare 5mm LEDs to avoid over-currenting Arduino digital pins.',
    steps: [
      { title: 'Mount traffic poles on opposite corners', detail: 'Verify clear sightlines across both intersecting roads.' },
      { title: 'Wire Red/Yellow/Green LED channels', detail: 'Test each color briefly before adding adaptive sensor rules.' },
      { title: 'Position IR vehicle sensors on curbs', detail: 'Adjust pot sensitivity so toy cars trigger reliably from 6–10 cm.' },
      { title: 'Compare wait times (Fixed vs. AI)', detail: 'Time 20 toy cars under fixed 5s timers vs. adaptive density timing and graph results!' },
    ],
    code: {
      arduino: `// Adaptive Density Traffic Controller
const int A_R=2, A_Y=3, A_G=4, B_R=5, B_Y=6, B_G=7;
const int IR_A=8, IR_B=9;

void setPhase(bool aGreen, int holdMs) {
  digitalWrite(A_G, aGreen); digitalWrite(A_R, !aGreen);
  digitalWrite(B_G, !aGreen); digitalWrite(B_R, aGreen);
  digitalWrite(A_Y, LOW); digitalWrite(B_Y, LOW);
  delay(holdMs);
  digitalWrite(A_G, LOW); digitalWrite(B_G, LOW);
  digitalWrite(aGreen ? A_Y : B_Y, HIGH);
  delay(1200);
}

void setup() {
  for (int p = 2; p <= 7; p++) pinMode(p, OUTPUT);
  pinMode(IR_A, INPUT); pinMode(IR_B, INPUT);
}

void loop() {
  bool heavyA = (digitalRead(IR_A) == LOW);
  bool heavyB = (digitalRead(IR_B) == LOW);
  setPhase(true, heavyA ? 7000 : 3500);
  setPhase(false, heavyB ? 7000 : 3500);
}`,
      python: `# Simple rule-based / ML green-time estimator
def adaptive_green_seconds(cars_lane_a, cars_lane_b):
    total = max(1, cars_lane_a + cars_lane_b)
    green_a = round(4 + 12 * (cars_lane_a / total), 1)
    green_b = round(4 + 12 * (cars_lane_b / total), 1)
    return green_a, green_b

print("Traffic A=8, B=2 -> Green(s):", adaptive_green_seconds(8, 2))`,
      blocks: [
        { type: 'loop', text: 'Forever check cars waiting on Road A and Road B:', indent: false },
        { type: 'sensor', text: 'If Road A has more cars → give Road A a LONGER green light', indent: true },
        { type: 'motion', text: 'Show Yellow warning light before switching', indent: true },
        { type: 'sensor', text: 'If Road B is busy → give Road B extra green time too!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Playto Labs', type: 'curriculum', title: 'Smart Cities & Sensor Automation Module', snippet: 'Using real-world traffic problems to teach conditional branching and data collection.', url: 'https://www.playtolabs.com/', badge: 'Module' },
    ],
  },

  {
    id: 'gesture-controlled-bot',
    title: 'Gesture-Controlled AI Rover',
    domain: 'ai',
    archetype: 'rover',
    gradeRange: '8–12',
    ageGroup: '14–17 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    buildTime: '4 hrs',
    costInr: 2290,
    costUsd: 29,
    summary:
      'Drive a 4WD rover wirelessly with hand gestures — either tilt-classified via an MPU6050 glove sensor or webcam hand-landmark recognition using MediaPipe in Python.',
    curriculumTags: ['CBSE AI Computer Vision', 'Human-Robot Interaction'],
    abilities: [
      'Maps 5 intuitive hand gestures (Open, Fist, Left, Right, Back) to drive commands.',
      'Wireless BLE/Wi-Fi telemetry decouples the driver from the chassis.',
      'Optional Teachable Machine / MediaPipe hand-skeleton pipeline in Python.',
    ],
    components: [
      { partId: 'chassis', name: '4WD Rover Chassis', qty: 1, spec: 'Standard dual-deck frame', voltage: '—', costInr: 320 },
      { partId: 'controller', name: 'ESP32 DevKit (Wi-Fi / BLE)', qty: 1, spec: 'Low-latency wireless command receiver', voltage: '3.3V/5V', costInr: 520 },
      { partId: 'driver', name: 'L298N Dual H-Bridge', qty: 1, spec: 'PWM motor drive', voltage: '7.4V', costInr: 190 },
      { partId: 'sensor', name: 'MPU6050 IMU (Glove) / Webcam', qty: 1, spec: '6-axis accelerometer/gyro or laptop cam', voltage: '3.3–5V', costInr: 220 },
      { partId: 'wheels', name: 'DC Gear Motors + Wheels', qty: 4, spec: '300 RPM geared shafts', voltage: '6–9V', costInr: 360 },
      { partId: 'battery', name: '2S 18650 Battery Pack', qty: 1, spec: '7.4V portable power', voltage: '7.4V', costInr: 240 },
    ],
    connections: [
      { wireId: 'gc-1', fromPart: 'controller', fromPin: 'GPIO25/26', toPart: 'driver', toPin: 'IN1/IN2', colorName: 'Green', hex: '#16a34a', signal: 'Direction', notes: 'Left motor control from gesture packet' },
      { wireId: 'gc-2', fromPart: 'controller', fromPin: 'GPIO27/14', toPart: 'driver', toPin: 'IN3/IN4', colorName: 'Blue', hex: '#2563eb', signal: 'Direction', notes: 'Right motor control' },
      { wireId: 'gc-3', fromPart: 'battery', fromPin: '7.4V +', toPart: 'driver', toPin: '12V IN', colorName: 'Red', hex: '#dc2626', signal: 'Power', notes: 'Main rover drive rail' },
    ],
    safetyNote: 'Add a 500 ms command watchdog so the rover automatically stops if wireless packets drop.',
    steps: [
      { title: 'Flash ESP32 receiver firmware', detail: 'Accept single-byte commands: F, B, L, R, S.' },
      { title: 'Train or map hand gestures', detail: 'Use MediaPipe Hands finger count or MPU6050 tilt thresholds.' },
      { title: 'Add safety watchdog timeout', detail: 'Stop motors if no packet arrives within 500 ms.' },
    ],
    code: {
      arduino: `// ESP32 Bluetooth/Serial Gesture Command Receiver
void applyCmd(char c) {
  switch (c) {
    case 'F': Serial.println("FORWARD"); break;
    case 'B': Serial.println("REVERSE"); break;
    case 'L': Serial.println("PIVOT LEFT"); break;
    case 'R': Serial.println("PIVOT RIGHT"); break;
    default:  Serial.println("STOP"); break;
  }
}
void setup() { Serial.begin(115200); }
void loop() {
  if (Serial.available()) applyCmd(Serial.read());
}`,
      python: `# Gesture Classifier mapping hand landmarks -> Rover Command
def classify_fingers(fingers_up):
    mapping = {0: 'S', 1: 'F', 2: 'B', 3: 'L', 4: 'R', 5: 'S'}
    return mapping.get(fingers_up, 'S')

for f in [0, 1, 3, 4]:
    print(f"Fingers={f} -> Command={classify_fingers(f)}")`,
      blocks: [
        { type: 'sensor', text: 'Look at hand on camera / tilt glove', indent: false },
        { type: 'logic', text: 'If Fist (0 fingers) → STOP rover', indent: true },
        { type: 'motion', text: 'If 1 finger up → Drive FORWARD', indent: true },
        { type: 'motion', text: 'If tilt Left/Right → Steer toward hand', indent: true },
      ],
    },
    defaultSources: [
      { source: 'GitHub Open STEM', type: 'repository', title: 'MediaPipe Hand Gesture Robot Control', snippet: 'Real-time laptop webcam landmark detection streaming commands over serial/Wi-Fi.', url: 'https://github.com/', badge: 'Community' },
    ],
  },

  {
    id: 'voice-assistant-hub',
    title: 'Classroom AI Voice Hub',
    domain: 'ai',
    archetype: 'camera',
    gradeRange: '6–12',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    buildTime: '3 hrs',
    costInr: 1950,
    costUsd: 25,
    summary:
      'An interactive desk hub that listens for simple spoken commands ("lights on", "temperature", "quiz me"), classifies intent locally or via Python, and responds via OLED & RGB feedback.',
    curriculumTags: ['CBSE AI NLP Unit', 'Human-Centered Design'],
    abilities: [
      'Converts short voice phrases into structured hardware actions.',
      'Shows live intent confidence and response state on OLED screen.',
      'Lights RGB status ring (Listening / Thinking / Speaking / Idle).',
    ],
    components: [
      { partId: 'sbc', name: 'ESP32 / Raspberry Pi + USB Mic', qty: 1, spec: 'Wi-Fi audio processing node', voltage: '5V', costInr: 1100 },
      { partId: 'oled', name: '0.96" I2C OLED Display', qty: 1, spec: 'Status & intent output', voltage: '3.3–5V', costInr: 220 },
      { partId: 'ring', name: 'NeoPixel RGB Ring', qty: 1, spec: 'Visual feedback ring', voltage: '5V', costInr: 280 },
      { partId: 'base', name: 'Enclosure + Speaker/Buzzer', qty: 1, spec: 'Acoustic feedback module', voltage: '5V', costInr: 350 },
    ],
    connections: [
      { wireId: 'va-1', fromPart: 'sbc', fromPin: 'I2C', toPart: 'oled', toPin: 'SDA/SCL', colorName: 'Blue', hex: '#2563eb', signal: 'I2C', notes: 'Displays transcribed intent' },
      { wireId: 'va-2', fromPart: 'sbc', fromPin: 'GPIO18', toPart: 'ring', toPin: 'DIN', colorName: 'Green', hex: '#16a34a', signal: 'NeoPixel', notes: 'Status ring animations' },
    ],
    safetyNote: 'Use push-to-talk button mode in classrooms so the microphone only listens during student demos.',
    steps: [
      { title: 'Wire OLED & RGB ring to controller', detail: 'Test I2C address 0x3C with scanner sketch.' },
      { title: 'Build intent dictionary in Python', detail: 'Start with keyword matching, then compare against TF-IDF/Naive Bayes.' },
      { title: 'Bind actions to visual LED cues', detail: 'Show blue while listening, green for recognized command.' },
    ],
    code: {
      arduino: `// Voice Hub Serial Bridge — OLED + LED Feedback
void setup() { Serial.begin(115200); }
void loop() {
  if (Serial.available()) {
    String intent = Serial.readStringUntil('\\n');
    Serial.println("HUB_ACK:" + intent);
  }
}`,
      python: `# Lightweight Intent Classifier (No API keys needed)
INTENTS = {
    "lights_on": ["light on", "bright", "lamp"],
    "lights_off": ["light off", "dark", "sleep"],
    "weather": ["temperature", "weather", "hot", "humidity"],
}

def predict_intent(text):
    t = text.lower()
    for intent, cues in INTENTS.items():
        if any(c in t for c in cues):
            return intent
    return "unknown"

print(predict_intent("Hey hub, what is the temperature?"))`,
      blocks: [
        { type: 'event', text: 'When Push-to-Talk button is pressed', indent: false },
        { type: 'sensor', text: 'Listen to student voice phrase', indent: true },
        { type: 'logic', text: 'Match words to an Intent (Lights / Weather / Quiz)', indent: true },
        { type: 'motion', text: 'Display answer on OLED & glow green ring!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'CBSE AI', type: 'curriculum', title: 'Natural Language Processing (NLP) for K-12', snippet: 'Tokenization, bag-of-words, and intent classification classroom labs.', url: 'https://cbseacademic.nic.in/ai.html', badge: 'Syllabus' },
    ],
  },

  /* ===================== STEM PROJECTS ===================== */
  {
    id: 'solar-tracker-stem',
    title: 'Dual-Axis Solar Tracker',
    domain: 'stem',
    archetype: 'solar',
    gradeRange: '6–12',
    ageGroup: '11–13 yrs',
    level: 'Intermediate',
    difficulty: 'Intermediate',
    buildTime: '3–4 hrs',
    costInr: 1650,
    costUsd: 21,
    summary:
      'A smart photovoltaic panel mounted on an azimuth-elevation gimbal that senses sunlight with 4 LDR photoresistors and continuously aims perpendicular to the sun for up to 35% higher energy yield.',
    curriculumTags: ['Renewable Energy Physics', 'Playto Labs Green Tech', 'Geometry & Angles'],
    abilities: [
      'Compares top/bottom and left/right light intensity using 4 analog LDR dividers.',
      'Tracks light sources automatically across pan (180°) and tilt (90°) axes.',
      'Measures generated panel voltage live and logs efficiency vs. a fixed panel.',
    ],
    components: [
      { partId: 'panel', name: '6V / 5W Mini Solar Panel', qty: 1, spec: 'Polycrystalline PV module', voltage: '6V', costInr: 380 },
      { partId: 'controller', name: 'Arduino Uno R3', qty: 1, spec: '4× ADC inputs (A0–A3) + 2× PWM', voltage: '5V', costInr: 450 },
      { partId: 'ldr', name: '4× LDR Sensors + 10kΩ Dividers', qty: 4, spec: 'Cross-baffle shadow quadrant array', voltage: '5V', costInr: 120 },
      { partId: 'gimbal', name: 'Dual SG90 Pan-Tilt Bracket', qty: 1, spec: 'Azimuth + elevation servos', voltage: '5V', costInr: 340 },
      { partId: 'display', name: 'I2C OLED Voltage Monitor', qty: 1, spec: 'Displays Vout, az/el & delta', voltage: '5V', costInr: 220 },
      { partId: 'base', name: 'Weighted Mast Baseplate', qty: 1, spec: 'Low-center acrylic base', voltage: '—', costInr: 140 },
    ],
    connections: [
      { wireId: 'sol-1', fromPart: 'ldr', fromPin: 'TL/TR/BL/BR', toPart: 'controller', toPin: 'A0–A3', colorName: 'Yellow', hex: '#ca8a04', signal: 'Analog', notes: 'Quadrant light readings (0–1023)' },
      { wireId: 'sol-2', fromPart: 'controller', fromPin: 'D9 / D10', toPart: 'gimbal', toPin: 'AZ / EL', colorName: 'Orange', hex: '#ea580c', signal: 'Servo PWM', notes: 'Aims solar panel straight at peak light' },
      { wireId: 'sol-3', fromPart: 'panel', fromPin: 'VOUT', toPart: 'controller', toPin: 'A4 (div)', colorName: 'Red', hex: '#dc2626', signal: 'Voltage', notes: 'Monitor energy harvest via divider' },
    ],
    safetyNote: 'Use a voltage divider (2× 10kΩ) before reading any solar panel rated above 5V into an Arduino analog pin.',
    steps: [
      { title: 'Build cross-shaped shadow divider', detail: 'Mount 4 LDRs separated by opaque cardboard/acrylic fins so tilt casts a crisp shadow.' },
      { title: 'Wire 10kΩ pull-down resistors', detail: 'Verify A0–A3 readings rise when shining a phone flashlight onto each sensor.' },
      { title: 'Assemble pan-tilt servos & panel', detail: 'Route servo wires cleanly so gimbal turns freely without tension.' },
      { title: 'Run Fixed vs. Tracking experiment', detail: 'Record voltage every 15 minutes or sweep a lamp in a 180° arc and plot power gain!' },
    ],
    code: {
      arduino: `#include <Servo.h>
Servo pan, tilt;
int panPos = 90, tiltPos = 55;
const int DEADBAND = 35;

void setup() {
  Serial.begin(9600);
  pan.attach(9); tilt.attach(10);
  pan.write(panPos); tilt.write(tiltPos);
}

void loop() {
  int tl = analogRead(A0), tr = analogRead(A1);
  int bl = analogRead(A2), br = analogRead(A3);
  int avgT = (tl + tr) / 2, avgB = (bl + br) / 2;
  int avgL = (tl + bl) / 2, avgR = (tr + br) / 2;

  if (abs(avgT - avgB) > DEADBAND) {
    tiltPos = constrain(tiltPos + (avgT > avgB ? -2 : 2), 20, 110);
    tilt.write(tiltPos);
  }
  if (abs(avgL - avgR) > DEADBAND) {
    panPos = constrain(panPos + (avgL > avgR ? -2 : 2), 15, 165);
    pan.write(panPos);
  }
  delay(80);
}`,
      python: `# Solar incidence efficiency calculator (cos(theta) law)
import math
for deg in [0, 15, 30, 45, 60, 75]:
    eff = math.cos(math.radians(deg)) * 100
    print(f"Angle error {deg:2d}° -> {eff:5.1f}% peak irradiance")`,
      blocks: [
        { type: 'loop', text: 'Forever compare Top, Bottom, Left & Right light sensors:', indent: false },
        { type: 'logic', text: 'If Left is brighter → turn Panel slightly Left', indent: true },
        { type: 'logic', text: 'If Top is brighter → tilt Panel higher toward the sun', indent: true },
        { type: 'sensor', text: 'Display generated voltage & efficiency on screen!', indent: false },
      ],
    },
    defaultSources: [
      { source: 'NREL Education', type: 'reference', title: 'Photovoltaic Tilt & Solar Tracking Fundamentals', snippet: 'Cosine loss law explains why dual-axis tracking improves daily kWh yield.', url: 'https://www.nrel.gov/', badge: 'Science' },
    ],
  },

  {
    id: 'smart-plant-watering',
    title: 'Smart Automated Plant System',
    domain: 'stem',
    archetype: 'plant',
    gradeRange: '4–10',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    buildTime: '2–3 hrs',
    costInr: 1280,
    costUsd: 16,
    summary:
      'An automated indoor planter that reads soil moisture with a capacitive probe, displays plant hydration health, and triggers a mini submersible water pump via relay only when soil dries out.',
    curriculumTags: ['Biology & Botany Lab', 'Playto Labs Everyday Tech', 'SDG 6 Water Saving'],
    abilities: [
      'Prevents both over-watering and drought stress using hysteresis thresholds.',
      'Triggers a 5V water pump cleanly through an opto-isolated relay module.',
      'Logs soil moisture %, air temp, and humidity (DHT22) for science fair charts.',
    ],
    components: [
      { partId: 'pot', name: 'Planter Bed + Water Reservoir', qty: 1, spec: 'Soil box + transparent water tank', voltage: '—', costInr: 220 },
      { partId: 'controller', name: 'Arduino Uno / ESP32', qty: 1, spec: 'Reads sensor & drives relay + LED', voltage: '5V', costInr: 450 },
      { partId: 'moisture', name: 'Capacitive Soil Moisture Sensor', qty: 1, spec: 'Corrosion-resistant analog probe', voltage: '3.3–5V', costInr: 140 },
      { partId: 'pump', name: '5V Mini Submersible Pump + Tube', qty: 1, spec: '80–120 L/hr silicone drip hose', voltage: '5V', costInr: 160 },
      { partId: 'relay', name: '1-Channel 5V Relay Module', qty: 1, spec: 'Isolates pump inductive load', voltage: '5V', costInr: 110 },
      { partId: 'dht', name: 'DHT22 Temp/Humidity + Grow LED', qty: 1, spec: 'Microclimate monitoring & fill light', voltage: '5V', costInr: 200 },
    ],
    connections: [
      { wireId: 'pl-1', fromPart: 'moisture', fromPin: 'AOUT', toPart: 'controller', toPin: 'A0', colorName: 'Green', hex: '#16a34a', signal: 'Analog', notes: 'Wet ~300, Dry ~750 (calibrate in your soil)' },
      { wireId: 'pl-2', fromPart: 'controller', fromPin: 'D7', toPart: 'relay', toPin: 'IN', colorName: 'Blue', hex: '#2563eb', signal: 'Control', notes: 'Switches pump ON only when dry' },
      { wireId: 'pl-3', fromPart: 'relay', fromPin: 'NO', toPart: 'pump', toPin: 'VCC', colorName: 'Red', hex: '#dc2626', signal: 'Switched 5V', notes: 'Pump runs for timed 2-second burst' },
    ],
    safetyNote: 'Keep electronics and breadboard elevated ABOVE the water reservoir rim so splashes never reach the Arduino.',
    steps: [
      { title: 'Calibrate dry vs. wet sensor readings', detail: 'Note Serial value in dry soil and freshly watered soil to set safe thresholds.' },
      { title: 'Submerge pump & route drip tube', detail: 'Secure silicone tube above the soil bed without touching electronics.' },
      { title: 'Wire relay IN to D7 & test dry trigger', detail: 'Use a 2s watering burst followed by a 10s soak delay so water absorbs first.' },
    ],
    code: {
      arduino: `const int MOIST_PIN = A0, RELAY_PIN = 7;
const int DRY_THRESHOLD = 620;

void setup() {
  Serial.begin(9600);
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, HIGH); // Active-LOW relay off
}

void loop() {
  int val = analogRead(MOIST_PIN);
  Serial.print("Moisture Raw: "); Serial.println(val);
  if (val > DRY_THRESHOLD) {
    digitalWrite(RELAY_PIN, LOW);  // Pump ON
    delay(2000);
    digitalWrite(RELAY_PIN, HIGH); // Pump OFF
    delay(8000); // Wait for soil absorption
  }
  delay(1000);
}`,
      python: `# Water-savings analysis log helper
def irrigation_decision(raw_moisture, dry_thresh=620, wet_thresh=420):
    if raw_moisture > dry_thresh:
        return "WATER_ON (2s pulse)"
    elif raw_moisture < wet_thresh:
        return "SOIL_SATURATED (skip)"
    return "HEALTHY (idle)"

for m in [390, 520, 680]:
    print(m, "->", irrigation_decision(m))`,
      blocks: [
        { type: 'loop', text: 'Every 5 seconds check Soil Moisture probe:', indent: false },
        { type: 'logic', text: 'If soil is DRY → Turn Water Pump ON for 2 seconds', indent: true },
        { type: 'motion', text: 'Turn Pump OFF and let water soak into roots', indent: true },
        { type: 'sensor', text: 'If soil is happy → show green status light!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Arduino STEM', type: 'reference', title: 'Automated Irrigation & Capacitive Sensing', snippet: 'Using capacitive probes instead of resistive strips prevents copper electrolysis.', url: 'https://docs.arduino.cc/', badge: 'Best Practice' },
    ],
  },

  {
    id: 'weather-aqi-station',
    title: 'Weather & Air Quality Station',
    domain: 'stem',
    archetype: 'solar',
    gradeRange: '6–12',
    ageGroup: '11–13 yrs',
    level: 'Beginner',
    difficulty: 'Beginner–Int',
    buildTime: '2.5 hrs',
    costInr: 1480,
    costUsd: 19,
    summary:
      'A solar-assisted environmental telemetry station tracking temperature, humidity, barometric pressure, and air quality index (AQI) with live OLED readout and trend logging.',
    curriculumTags: ['Earth Science & Climate', 'IoT Data Logging', 'NEP 2020 Middle Stage'],
    abilities: [
      'Reads temperature (±0.5°C), humidity, and altitude pressure simultaneously.',
      'Computes heat index and air quality trend flags for classroom dashboards.',
      'Can log CSV data directly to computer or push JSON to Wi-Fi dashboard.',
    ],
    components: [
      { partId: 'controller', name: 'ESP32 / Arduino Uno', qty: 1, spec: 'I2C + Wi-Fi logging ready', voltage: '3.3–5V', costInr: 520 },
      { partId: 'ldr', name: 'DHT22 + BMP280 + MQ-135 Suite', qty: 1, spec: 'Temp, Humidity, Pressure & Gas', voltage: '5V', costInr: 460 },
      { partId: 'display', name: '0.96" I2C OLED Display', qty: 1, spec: 'Live station dashboard', voltage: '3.3–5V', costInr: 220 },
      { partId: 'panel', name: '5V Solar Trickle Panel', qty: 1, spec: 'Outdoor demonstration power', voltage: '5V', costInr: 280 },
    ],
    connections: [
      { wireId: 'wx-1', fromPart: 'ldr', fromPin: 'SDA/SCL', toPart: 'controller', toPin: 'A4/A5', colorName: 'Blue', hex: '#2563eb', signal: 'I2C', notes: 'Shared bus for BMP280 & OLED' },
      { wireId: 'wx-2', fromPart: 'ldr', fromPin: 'MQ A0', toPart: 'controller', toPin: 'A0', colorName: 'Yellow', hex: '#ca8a04', signal: 'Analog', notes: 'Air quality gas voltage' },
    ],
    safetyNote: 'MQ-135 gas heaters warm up slightly; allow 2 minutes of preheat in clean outdoor air before reading baseline.',
    steps: [
      { title: 'Verify I2C devices on shared bus', detail: 'OLED (0x3C) and BMP280 (0x76) share SDA/SCL neatly.' },
      { title: 'Mount sensors in shaded louver housing', detail: 'Avoid direct sunlight on DHT22 so air temperature stays accurate.' },
      { title: 'Record 24-hour classroom CSV', detail: 'Graph morning vs. afternoon humidity and CO₂ spikes.' },
    ],
    code: {
      arduino: `// Weather & AQI Telemetry Output (CSV over Serial)
void setup() {
  Serial.begin(9600);
  Serial.println("time_s,temp_c,humidity_pct,aqi_raw");
}
void loop() {
  int aqi = analogRead(A0);
  float temp = 26.4; // Replace with dht.readTemperature()
  float hum = 58.0;  // Replace with dht.readHumidity()
  Serial.print(millis() / 1000); Serial.print(",");
  Serial.print(temp); Serial.print(",");
  Serial.print(hum); Serial.print(",");
  Serial.println(aqi);
  delay(2000);
}`,
      python: `# Compute Heat Index & Comfort Category
def heat_index_c(t, rh):
    return round(t + 0.055 * (rh - 50), 1)

print("Feels like:", heat_index_c(32, 74), "°C")`,
      blocks: [
        { type: 'loop', text: 'Every 2 seconds read Temp, Humidity & Air Sensor:', indent: false },
        { type: 'sensor', text: 'Show live weather numbers on the OLED screen', indent: true },
        { type: 'logic', text: 'If Air Quality worsens → blink yellow warning LED!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'IoT STEM Lab', type: 'reference', title: 'Microclimate Sensors & School Weather Logs', snippet: 'Using BMP280, DHT22, and CSV plotting to teach atmospheric science.', url: 'https://thestempedia.com/', badge: 'Lab' },
    ],
  },

  {
    id: 'wind-turbine-stem',
    title: 'Wind Turbine Generator Lab',
    domain: 'stem',
    archetype: 'wind',
    gradeRange: '2–10',
    ageGroup: '7–10 yrs',
    level: 'Beginner',
    difficulty: 'Beginner',
    buildTime: '1.5–2 hrs',
    costInr: 980,
    costUsd: 13,
    summary:
      'A sleek desktop horizontal-axis wind turbine model demonstrating Faraday’s law of induction by converting spinning airfoil blade energy directly into measurable voltage lighting an LED array.',
    curriculumTags: ['Physics: Energy Conversion', 'Foundational & Middle STEM'],
    abilities: [
      'Converts kinetic wind energy into electrical DC voltage via geared generator.',
      'Lets students swap 2-blade vs. 3-blade hubs and blade pitch angles to compare output.',
      'Displays live RPM and generated power (mW) when read by an Arduino ADC pin.',
    ],
    components: [
      { partId: 'blades', name: '3-Blade Aerodynamic Rotor Hub', qty: 1, spec: 'Balanced curved airfoil blades', voltage: '—', costInr: 210 },
      { partId: 'nacelle', name: 'DC Generator Motor + Nacelle', qty: 1, spec: 'Low-cogging micro generator', voltage: '0–9V out', costInr: 240 },
      { partId: 'tower', name: 'Tapered Mast + Weighted Base', qty: 1, spec: 'Vibration-damped lab stand', voltage: '—', costInr: 220 },
      { partId: 'load', name: 'Load Circuit + LED Strip + Diode', qty: 1, spec: '1N4007 diode prevents reverse flow', voltage: '3–5V', costInr: 110 },
      { partId: 'meter', name: 'Arduino Voltage Logger (Optional)', qty: 1, spec: 'Plots wind speed vs. milliwatts', voltage: '5V', costInr: 200 },
    ],
    connections: [
      { wireId: 'wt-1', fromPart: 'nacelle', fromPin: 'GEN +', toPart: 'load', toPin: 'DIODE ANODE', colorName: 'Red', hex: '#dc2626', signal: 'Generated DC', notes: 'Protects against reverse spin polarity' },
      { wireId: 'wt-2', fromPart: 'load', fromPin: 'SENSE', toPart: 'meter', toPin: 'A0', colorName: 'Teal', hex: '#0d9488', signal: 'Voltage', notes: 'Measures generated V under variable wind' },
    ],
    safetyNote: 'Stand safely to the side of spinning blades when using a desk fan at high speed.',
    steps: [
      { title: 'Mount generator snugly inside nacelle', detail: 'Align shaft horizontally with zero wobble.' },
      { title: 'Press-fit 3 airfoil blades symmetrically', detail: 'Set all blades to equal pitch angle (~15°) for smooth spin-up.' },
      { title: 'Test with table fan at 3 speeds', detail: 'Record generated voltage and compare 10° vs 25° blade pitch!' },
    ],
    code: {
      arduino: `// Wind Turbine Output Voltage & Power Logger
const float R_LOAD = 100.0; // Ohms load resistor
void setup() { Serial.begin(9600); }
void loop() {
  int raw = analogRead(A0);
  float v = (raw / 1023.0) * 5.0 * 2.0; // 2:1 divider
  float mw = (v * v / R_LOAD) * 1000.0;
  Serial.print("V="); Serial.print(v, 2);
  Serial.print("V  Power="); Serial.print(mw, 1); Serial.println("mW");
  delay(250);
}`,
      python: `# Wind Power Equation: P = 0.5 * rho * A * v^3 * Cp
import math
def wind_power_w(radius_m, wind_ms, cp=0.35, rho=1.225):
    area = math.pi * radius_m ** 2
    return round(0.5 * rho * area * (wind_ms ** 3) * cp, 3)

for v in [2, 4, 6, 8]:
    print(f"Wind {v} m/s -> {wind_power_w(0.12, v)} W (note cubic scaling!)")`,
      blocks: [
        { type: 'event', text: 'Blow air from fan across the 3 curved blades', indent: false },
        { type: 'motion', text: 'Blades spin magnets inside the generator coil', indent: true },
        { type: 'sensor', text: 'Measure electricity voltage created (Volts)', indent: true },
        { type: 'logic', text: 'Faster wind → Brighter LEDs and higher power!', indent: true },
      ],
    },
    defaultSources: [
      { source: 'Renewable Lab', type: 'reference', title: 'Betz Limit & Cubic Wind Power Law', snippet: 'Doubling wind speed multiplies available kinetic energy by 8×.', url: 'https://www.nrel.gov/', badge: 'Physics' },
    ],
  },
];

export const PROJECTS = [
  ...BASE_PROJECTS.slice(0, 1),
  ...WORKBOOK_PROJECTS,
  ...MECHANICS_PROJECTS,
  ...AI_CURATED_PROJECTS,
  ...AERO_PROJECTS,
  ...BASE_PROJECTS.slice(1),
];

export const PROMPT_SUGGESTIONS = [
  'Navigation rover',
  '2-Liter water bottle rocket',
  'FT-Tiny Trainer RC control surfaces',
  'Rocket CG vs CP stability',
  'ESP32 rocket avionics apogee latch',
  'PictoBlox emotion detector',
  'Seesaw lever & fulcrum',
  'Dual-axis solar tracker',
];
