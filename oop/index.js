"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _FabricarRobot_skills, _FabricarRobot_messages;
const sleep = (time) => __awaiter(void 0, void 0, void 0, function* () {
    yield new Promise(resolve => {
        setTimeout(() => {
            resolve();
        }, time);
    });
});
// interface MessageSender {
//     send: () => void;
// }
class MessageSender {
}
class Robot {
    caminar() {
        console.log("Robot caminando...");
    }
}
class RobotRX extends Robot {
    correr() {
        console.log("Robot corriendo...");
    }
}
class RobotRX1000 extends RobotRX {
    volar() {
        console.log("Robot volando...");
    }
}
const executeRobotRX1000 = (robot) => {
    robot.caminar();
    robot.correr();
    robot.volar();
};
// fabricarRobot.with.with
class FabricarRobot {
    constructor(name) {
        _FabricarRobot_skills.set(this, []);
        _FabricarRobot_messages.set(this, []);
        this.name = name;
    }
    withCaminar() {
        if (__classPrivateFieldGet(this, _FabricarRobot_skills, "f").includes(1)) {
            return this;
        }
        __classPrivateFieldGet(this, _FabricarRobot_skills, "f").push(1);
        __classPrivateFieldGet(this, _FabricarRobot_messages, "f").push(`El robot ${this.name} puede caminar`);
        return this;
    }
    withCorrer() {
        if (__classPrivateFieldGet(this, _FabricarRobot_skills, "f").includes(2)) {
            return this;
        }
        __classPrivateFieldGet(this, _FabricarRobot_skills, "f").push(2);
        __classPrivateFieldGet(this, _FabricarRobot_messages, "f").push(`El robot ${this.name} puede correr`);
        return this;
    }
    withVolar() {
        if (__classPrivateFieldGet(this, _FabricarRobot_skills, "f").includes(3)) {
            return this;
        }
        __classPrivateFieldGet(this, _FabricarRobot_skills, "f").push(3);
        __classPrivateFieldGet(this, _FabricarRobot_messages, "f").push(`El robot ${this.name} puede volar`);
        return this;
    }
    withLaser() {
        if (__classPrivateFieldGet(this, _FabricarRobot_skills, "f").includes(4)) {
            return this;
        }
        __classPrivateFieldGet(this, _FabricarRobot_skills, "f").push(4);
        __classPrivateFieldGet(this, _FabricarRobot_messages, "f").push(`El robot ${this.name} puede lanzar rayos lazer`);
        return this;
    }
    execute() {
        for (let message of __classPrivateFieldGet(this, _FabricarRobot_messages, "f")) {
            console.log(message);
        }
    }
}
_FabricarRobot_skills = new WeakMap(), _FabricarRobot_messages = new WeakMap();
const executeRobotSkills = (robot) => {
    robot.execute();
};
function main() {
    // const emailSender = new EmailSender()
    // const slackSender = new SlackSender()
    // sendMessage(emailSender)
    // sendMessage(slackSender)
    // const robot = new Robot()
    // const robotRX1000 = new RobotRX1000()
    // executeRobotRX1000(robotRX1000)
    const robot = new FabricarRobot("Robot")
        .withCaminar();
    executeRobotSkills(robot);
    console.log("\n");
    const robotRX1000 = new FabricarRobot("RobotRX1000")
        .withCaminar()
        .withCorrer()
        .withVolar();
    executeRobotSkills(robotRX1000);
    console.log("\n");
    const robotRX2000 = new FabricarRobot("RobotRX2000")
        .withCaminar()
        .withCorrer()
        .withVolar()
        .withLaser();
    executeRobotSkills(robotRX2000);
}
main();
