# DevOps for Cyber-Physical Systems · University of Bern · 2026

Mixed reality teleoperation system for two SO-101 robotic arms using Meta Quest 3,
integrated with the LeRobot framework for imitation learning.

## Team
| Name | Role |
|---|---|
| Dominic Kronig | undef |
| Edward Haynes | System Architect & Hardware Lead |
| Ramon Näf | undef |
| Yanis Berger | DevOps Lead / CI & Data Pipeline |

## Stack
- **Robot**: SO-101 (HuggingFace LeRobot), ROS2, rosbridge
- **MR Interface**: Meta Quest 3, WebXR, SimNav-XR
- **Pipeline**: Docker Compose, LeRobotDataset, ACT training
- **CI**: GitHub Actions

## Supervisors
- Prakash Aryan (prakash.aryan@unibe.ch)
- Dr. Sebastiano Panichella (sebastiano.panichella@unibe.ch)

## System architecture

![System architecture](images/architecture-diagramme.png)





## Setup

### Lerobot SO-101 callibration
See https://huggingface.co/docs/lerobot/so101?example=Linux for complete setup guide.

1. Activate the python venv with uv and connect the arms and identify the individual connection points.
2. Connect both arms via USB cable and run `lerobot-find-port` to identify which arm corresponds to which USB port (do this for both arms).
3. Elevate their privilages: (Replace /dev/ttyACMX with the ports for the arms.)
4. Callibrate the Arms first. Do this for both arms and follow the instructions (DON'T FORGET TO CHANGE PORT AND ID). If this gives you any trouble, disconnect one of the arms and try again one at a time.

```
# Example for right arm
lerobot-calibrate \
--robot.type=so101_follower \
--robot.port=/dev/ttyACM1 \
--robot.id=right_arm
```

### Telegrip SO-101 setup
#### 
1. Follows steps 1 - 3 from Lerobot SO-101 callibration. 
2. Update the information for the arms in `/telegrip/config.yamal`, specifically the name and port for the arms.

3. Start telegrip
```
telegrip --log-level info
```
- This command will ask you to either recallibrate the arms again or to use the given callibration if the names match (I recommend to do the recallibration the first time).

4. Start up the VR Headset and go to `https://...:...` (given in the terminal), in a browser on your computer as well as in the VR Headset.
    - In the browser on your computer start up the arms
    - In the browser in the VR Headset connect the controllers and enter VR.

And we're done :)
