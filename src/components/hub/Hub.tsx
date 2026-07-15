import Hero from "./Hero";
import ApplicationsWidget from "./ApplicationsWidget";
import Dashboard from "@/components/dashboard";



export default function Hub() {

    return (

        <div className="space-y-10">

            <Hero />

            <ApplicationsWidget />

            <Dashboard />

        </div>

    );

}