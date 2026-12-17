import Link from "next/link";
import { LogUdAction } from "./actions/logUdAction";

export default function LogUdKnap() {
    return (
        <form action={LogUdAction}>
            <button className={"logud"}>Log Ud</button>
        </form>
    )
}