# Arduino Solar Tracker - Circuit Wiring Diagram (3-Pin LDR Modules)

## Component Check
You have **3-Pin LDR Modules**. These are easier to use than raw components because **you do NOT need to add external resistors**. The resistor is already built into the small board.

## Pinout (Typical)
Your module likely has 3 pins labeled somewhat like this:
- **VCC** (or + or 5V): Power
- **GND** (or - or G): Ground
- **OUT** (or S or SIG): Signal Output

## Connections

| Module Pin | Connect To (Arduino) |
|------------|----------------------|
| **VCC**    | **5V**               |
| **GND**    | **GND**              |
| **OUT/S**  | **Analog Pin**       |

### Pin Mapping

| Sensor Module | Position    | Arduino Pin |
|---------------|-------------|-------------|
| Module 1      | Top-Left    | **A0**      |
| Module 2      | Top-Right   | **A1**      |
| Module 3      | Bottom-Left | **A2**      |
| Module 4      | Bottom-Right| **A3**      |

## Wiring Diagram

```
[LDR Module 1 (Top-Left)]
   GND ─────────────────────── GND
   VCC ─────────────────────── 5V
   OUT ─────────────────────── A0

[LDR Module 2 (Top-Right)]
   GND ─────────────────────── GND
   VCC ─────────────────────── 5V
   OUT ─────────────────────── A1

[LDR Module 3 (Bottom-Left)]
   GND ─────────────────────── GND
   VCC ─────────────────────── 5V
   OUT ─────────────────────── A2

[LDR Module 4 (Bottom-Right)]
   GND ─────────────────────── GND
   VCC ─────────────────────── 5V
   OUT ─────────────────────── A3
```

## Power Rail (Breadboard) Recommendation

Since you have 4 modules needing 5V and GND, use a breadboard rail:

1. Connect Arduino **5V** to the **Red (+)** rail.
2. Connect Arduino **GND** to the **Blue (-)** rail.
3. Connect all 4 Modules' **VCC** to the **Red (+)** rail.
4. Connect all 4 Modules' **GND** to the **Blue (-)** rail.
5. Connect each **OUT** pin directly to its Analog Pin (A0, A1, A2, A3).

---
**Note**: You do **not** need to use the 5.6kΩ resistors you have. The modules handle that for you!
