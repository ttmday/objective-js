

const sleep = async (time: number) => {
    await new Promise<void>(resolve => {
        setTimeout(() => {
            resolve()
        }, time)
    })
}

// interface MessageSender {
//     send: () => void;
// }

abstract class MessageSender {
    abstract send(): void;
}

// class EmailSender extends MessageSender {

//     async send() {
//         await sleep(3000)
//         console.log("Email message Sending...")
//     }

//     readMessage() {

//     }

// }

// class SlackSender implements MessageSender {
//     async send() {
//         await sleep(3000)
//         console.log("Slack message Sending...")
//     }
// }


// const sendMessage = (sender: MessageSender) => {
//     sender.send()
// }

interface IRobot {
    caminar: () => void;
}

interface IRobotRx {
    caminar: () => void;
    correr: () => void;
}

interface IRobotRx1000 {
    caminar: () => void;
    correr: () => void;
    volar: () => void;
}


class Robot implements IRobot {
    caminar() {
        console.log("Robot caminando...");
    }
}

class RobotRX extends Robot implements IRobotRx {
    correr() {
        console.log("Robot corriendo...");
    }
}

class RobotRX1000 extends RobotRX implements IRobotRx1000 {
    volar() {
        console.log("Robot volando...");
    }
}

const executeRobotRX1000 = (robot: IRobotRx1000) => {
    robot.caminar();
    robot.correr();
    robot.volar()
}

// fabricarRobot.with.with

class FabricarRobot {

    name: string;

    constructor(name: string) {
        this.name = name;
    }


    #skills: number[] = [];
    #messages: string[] = [];

    withCaminar() {

        if (this.#skills.includes(1)) {
            return this;
        }

        this.#skills.push(1)
        this.#messages.push(`El robot ${this.name} puede caminar`)

        return this;
    }

    withCorrer() {
        if (this.#skills.includes(2)) {
            return this;
        }

        this.#skills.push(2)
        this.#messages.push(`El robot ${this.name} puede correr`);

        return this;
    }

    withVolar() {
        if (this.#skills.includes(3)) {
            return this;
        }

        this.#skills.push(3)
        this.#messages.push(`El robot ${this.name} puede volar`);
        return this;
    }

    withLaser() {
        if (this.#skills.includes(4)) {
            return this;
        }

        this.#skills.push(4)
        this.#messages.push(`El robot ${this.name} puede lanzar rayos lazer`)
        return this;
    }

    execute() {
        for (let message of this.#messages) {
            console.log(message)
        }
    }
}

interface ExecuteRobotSkills {
    execute: () => void;
}

const executeRobotSkills = (robot: ExecuteRobotSkills) => {
    robot.execute();
}

function main() {
    // const emailSender = new EmailSender()
    // const slackSender = new SlackSender()

    // sendMessage(emailSender)
    // sendMessage(slackSender)

    // const robot = new Robot()
    // const robotRX1000 = new RobotRX1000()

    // executeRobotRX1000(robotRX1000)


    const robot = new FabricarRobot("Robot")
        .withCaminar()

    executeRobotSkills(robot)

    console.log("\n")

    const robotRX1000 = new FabricarRobot("RobotRX1000")
        .withCaminar()
        .withCorrer()
        .withVolar()

    executeRobotSkills(robotRX1000)
    console.log("\n")

    const robotRX2000 = new FabricarRobot("RobotRX2000")
        .withCaminar()
        .withCorrer()
        .withVolar()
        .withLaser()
    executeRobotSkills(robotRX2000)


}


main();