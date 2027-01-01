
import { Toaster } from 'sonner'
import { useSelector } from 'react-redux'

import MainSidebar from '../Components/MainSidebar'
import MobileNavigation from '../Components/MobileNav'
import Headers from "../Components/Headers"
import { CheckReload } from '../Components/Reload'

import {
    FaClock,
    FaPlay,
    FaStop,
    FaEdit,
    FaTrash,
    FaPlus,
    FaCalendarAlt,
    FaHistory
} from 'react-icons/fa'
import api from '../Components/ApiInsstance'
import { user } from '../Components/Local'
import { useEffect, useState } from 'react'

function CronJobs() {

    const Theme = useSelector((state: any) => state.counter.value)

    CheckReload()



    const cardStyle = Theme
        ? "bg-slate-900 border-slate-800"
        : "bg-white border-slate-200 shadow-sm"

    const headingStyle = Theme
        ? "text-white"
        : "text-slate-900"

    const mutedStyle = Theme
        ? "text-slate-400"
        : "text-slate-500"

    const secondaryCard = Theme
        ? "bg-slate-800/60 border-slate-700"
        : "bg-slate-50 border-slate-200"

    const [cronJobList, SetcronJobList] = useState<any>([])
    const [ResctCronLogs, setResctCronLogs] = useState<any>([])
    console.log(cronJobList)

    useEffect(() => {
        const FetchTheCronJobList = async () => {


            try {
                const response = await api.get("/Automation/CronList", {
                    params: {


                        "userid": user?.ApplicationuserId
                    }
                })
                SetcronJobList(response?.data?.data)

            } catch (error) {
                console.log("server error")
            }



        }
        FetchTheCronJobList();
    }, [])

    // fetch  the  recent automation activities.
    useEffect(() => {
        const recentautomationactivities = async () => {


            try {
                const response = await api.get(`/RecentExecutionhistorylogs/logs?userid=${user.ApplicationuserId}`)

                setResctCronLogs(response.data.message)
            } catch (error) {

            }
        }
        recentautomationactivities()
    }, [])



    const formatTime = (time: any) => {
        if (!time) return "--";

        const [hours, minutes] = time.split(":");
        const date = new Date();
        date.setHours(Number(hours), Number(minutes));

        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });
    };

    const handelStartAuotomation = async (job: any) => {

        const Start: any = {
            "customCronExp": job.customCronExp,
            "userid": job.userid,
            "naukriApplicationId": job?.naukriApplicationId,
            "cornid": job?.cronJobId
        }

        try {
            const response = await api.post("/corn/start", Start)
            console.log(response)
        } catch (error) {
            console.log(error)

        }
    }

    const Filter_activeCronJobs = () => {
        const Count_activeJobCron = cronJobList.filter((cron: any) => cron?.isStartCron == true)
        // console.log(Count_activeJobCron.length + "check the lenfth")


        return Count_activeJobCron.length;

    }

    const Filter_notactiveCronJobs = () => {
        console.log(cronJobList)
        const Count_activeJobCron = cronJobList.filter((cron: any) => cron?.isStartCron != true)
        // console.log(Count_activeJobCron.length + "check the lenfth")


        return Count_activeJobCron.length;
    }
    // Filter_activeCronJobs()


    const [filterData, setfilterdata] = useState<any>(cronJobList)

    const filters = (option: String | any) => {
        // console.log(option)
        setfilterdata(cronJobList)


        switch (option.toLowerCase()) {
            case "isactive":

                const Count_activeJobCron = filterData.filter((cron: any) => cron?.isStartCron == true)
                SetcronJobList(Count_activeJobCron)


                break;
            case "notactive":

                const Count_disactiveJobCron = filterData.filter((cron: any) => cron?.isStartCron != true)
                SetcronJobList(Count_disactiveJobCron)
                console.log(option + "isactive")

                break;

            default:

                SetcronJobList(cronJobList)
                break;
        }



    }


    // Timestamp

    const Timestamp = (time: string) => {
        return new Date(time).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata"
        });
    };
    const HandelAutomationStop = async (job: any) => {

        if (!job?.cronJobId) {

            return alert("somethign went wrong.")
        }
        try {
            // console.log(job)

            const response = await api.patch(`/corn/stop?id=${job.cronJobId}`)
            console.log(response)
        } catch (error) {

        }
    }

    return (
        <>
            <div
                className={`min-h-screen transition-colors duration-300 ${Theme
                    ? "bg-slate-950 text-slate-100"
                    : "bg-slate-50 text-slate-800"
                    }`}
            >
                <MainSidebar />
                <MobileNavigation />

                <Toaster
                    theme={Theme ? "dark" : "light"}
                    richColors
                />

                <main className="lg:ml-64">
                    <Headers />

                    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">

                        {/* Page Header */}
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                            <div>
                                <h1 className={`text-2xl font-bold ${headingStyle}`}>
                                    Cron Jobs
                                </h1>

                                <p className={`mt-1 text-sm ${mutedStyle}`}>
                                    Manage and monitor your scheduled automation tasks.
                                </p>
                            </div>

                            <button className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700">
                                <FaPlus />
                                Create Cron Job
                            </button>

                        </div>


                        {/* Statistics Cards */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                            {/* Total Jobs */}
                            <div className={`rounded-xl border p-5 ${cardStyle}`}>
                                <div className="flex items-center justify-between">
                                    <p className={`text-sm ${mutedStyle}`}>
                                        Total Jobs
                                    </p>

                                    <FaClock className="text-violet-400" size={20} />
                                </div>

                                <h2 className={`mt-3 text-3xl font-bold ${headingStyle}`}>
                                    {cronJobList.length}
                                </h2>

                                <p className={`mt-1 text-xs ${mutedStyle}`}>
                                    All scheduled jobs
                                </p>
                            </div>


                            {/* Active Jobs */}
                            <div className={`rounded-xl border p-5 ${cardStyle}`}>
                                <div className="flex items-center justify-between">
                                    <p className={`text-sm ${mutedStyle}`}>
                                        Active Jobs
                                    </p>

                                    <FaPlay className="text-green-400" size={18} />
                                </div>

                                <h2 className="mt-3 text-3xl font-bold text-green-400">
                                    {Filter_activeCronJobs() || 0}
                                </h2>

                                <p className={`mt-1 text-xs ${mutedStyle}`}>
                                    Currently enabled
                                </p>
                            </div>


                            {/* Stopped Jobs */}
                            <div className={`rounded-xl border p-5 ${cardStyle}`}>
                                <div className="flex items-center justify-between">
                                    <p className={`text-sm ${mutedStyle}`}>
                                        Stopped Jobs
                                    </p>

                                    <FaStop className="text-red-400" size={18} />
                                </div>

                                <h2 className="mt-3 text-3xl font-bold text-red-400">
                                    {Filter_notactiveCronJobs() || 0}
                                </h2>

                                <p className={`mt-1 text-xs ${mutedStyle}`}>
                                    Currently disabled
                                </p>
                            </div>

                        </div>


                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className={`text-sm font-semibold ${headingStyle}`}>
                                    Automation Jobs
                                </h3>
                                <p className={`mt-1 text-xs ${mutedStyle}`}>
                                    Manage and filter your scheduled automations
                                </p>
                            </div>

                            <div className="relative">
                                <select
                                    name="status"
                                    id="status"
                                    defaultValue="All"
                                    onChange={(e) => filters(e.target.value)}
                                    className={`appearance-none cursor-pointer rounded-lg border py-2.5 pl-10 pr-10 text-sm font-medium outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 ${secondaryCard} ${headingStyle}`}
                                >
                                    <option value="All">All Status</option>
                                    <option value="Isactive">Active</option>
                                    <option value="Notactive">Inactive</option>
                                </select>

                                <svg
                                    className={`pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 ${mutedStyle}`}
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="M4 7h16M7 12h10m-7 5h4" />
                                </svg>

                                <svg
                                    className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 ${mutedStyle}`}
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <path d="m7 10 5 5 5-5" />
                                </svg>
                            </div>
                        </div>

                        {/* Scheduled Jobs */}
                        <div className="space-y-4">

                            <div className="flex items-center justify-between">
                                <h2 className={`text-lg font-semibold ${headingStyle}`}>
                                    Your Scheduled Jobs
                                </h2>

                                <span className={`text-sm ${mutedStyle}`}>
                                    3 Jobs
                                </span>
                            </div>

                            {cronJobList?.length === 0 ? (
                                <div
                                    className={`flex flex-col items-center justify-center py-12 px-6
        rounded-xl border border-dashed text-center transition-colors
        ${Theme
                                            ? "bg-slate-900/50 border-slate-700"
                                            : "bg-white border-slate-200"
                                        }`}
                                >

                                    {/* Icon */}
                                    <div
                                        className={`flex items-center justify-center w-14 h-14
            rounded-full mb-4
            ${Theme
                                                ? "bg-violet-500/10"
                                                : "bg-violet-100"
                                            }`}
                                    >
                                        <FaClock
                                            className="text-violet-500"
                                            size={24}
                                        />
                                    </div>

                                    {/* Heading */}
                                    <h3 className={`text-base font-semibold ${headingStyle}`}>
                                        No Cron Jobs Found
                                    </h3>

                                    {/* Description */}
                                    <p className={`text-sm mt-2 max-w-sm ${mutedStyle}`}>
                                        You haven't created any automation schedules yet.
                                        Create a cron job to start automating your tasks.
                                    </p>

                                </div>

                            ) : (

                                cronJobList?.map((job: any) => (

                                    <div
                                        key={job.naukriApplicationId}
                                        className={`rounded-xl border p-5 transition hover:border-violet-500/50 ${cardStyle}`}
                                    >

                                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                                            {/* Job Information */}
                                            <div className="flex items-start gap-4">

                                                <div className="rounded-xl bg-violet-500/10 p-3">
                                                    <FaCalendarAlt
                                                        className="text-violet-400"
                                                        size={22}
                                                    />
                                                </div>

                                                <div className="min-w-0">

                                                    <div className="flex flex-wrap items-center gap-3">

                                                        <h3 className={`font-semibold ${headingStyle}`}>
                                                            {job?.CronJobName}
                                                        </h3>

                                                        <span
                                                            className={`rounded-full px-3 py-1 text-xs font-medium ${job.isStartCron
                                                                ? "bg-green-500/10 text-green-400"
                                                                : "bg-red-500/10 text-red-400"
                                                                }`}
                                                        >
                                                            {job.isStartCron ? "Running" : "Stopped"}
                                                        </span>

                                                    </div>

                                                    {/* Schedule Information */}
                                                    <div className={`mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm ${mutedStyle}`}>

                                                        <span className="flex items-center gap-2">
                                                            <FaClock size={13} />
                                                            {formatTime(job?.automationStartTime)} -
                                                            {formatTime(job?.automationEndTime)}
                                                        </span>

                                                        <span className="flex items-center gap-2">
                                                            <FaCalendarAlt size={13} />
                                                            {job?.scheduleFrequency}
                                                        </span>

                                                        <span>{job.days}</span>

                                                    </div>

                                                    <p className={`mt-3 break-all text-xs ${mutedStyle}`}>
                                                        Cron Expression: {job?.customCronExp}
                                                    </p>

                                                </div>

                                            </div>

                                            {/* Action Buttons */}
                                            <div className="flex flex-wrap items-center gap-2">

                                                {job.isStartCron ? (
                                                    <button className="flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10"

                                                        onClick={() => HandelAutomationStop(job)}
                                                    >

                                                        <FaStop size={12} />
                                                        Stop
                                                    </button>
                                                ) : (
                                                    <button className="flex items-center gap-2 rounded-lg border border-green-500/30 px-4 py-2 text-sm font-medium text-green-400 transition hover:bg-green-500/10"

                                                        onClick={() => handelStartAuotomation(job)}
                                                    >
                                                        <FaPlay size={12} />
                                                        Start
                                                    </button>
                                                )}

                                                <button
                                                    className={`rounded-lg border p-2.5 transition hover:text-violet-400 ${Theme
                                                        ? "border-slate-700 text-slate-400 hover:bg-slate-800"
                                                        : "border-slate-200 text-slate-500 hover:bg-slate-100"
                                                        }`}
                                                    title="Edit"
                                                >
                                                    <FaEdit />
                                                </button>

                                                <button
                                                    className={`rounded-lg border p-2.5 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 ${Theme
                                                        ? "border-slate-700 text-slate-400"
                                                        : "border-slate-200 text-slate-500"
                                                        }`}
                                                    title="Delete"
                                                >
                                                    <FaTrash />
                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                ))
                            )}

                        </div>


                        {/* Execution History */}
                        <div className={`rounded-xl border p-5 ${cardStyle}`}>

                            <div className="mb-5 flex items-center gap-3">

                                <div className="rounded-lg bg-violet-500/10 p-2">
                                    <FaHistory className="text-violet-400" />
                                </div>

                                <div>
                                    <h2 className={`font-semibold ${headingStyle}`}>
                                        Recent Execution History
                                    </h2>

                                    <p className={`mt-1 text-xs ${mutedStyle}`}>
                                        Track your recent automation activities.
                                    </p>
                                </div>

                            </div>


                            <div className="space-y-4">

                                {/* logs */}


                                <div className={`rounded-xl border p-4 ${secondaryCard}`}>
                                    <div className="mb-4 flex items-center justify-between">
                                        <div>
                                            <h3 className={`text-sm font-semibold ${headingStyle}`}>
                                                Automation Activity
                                            </h3>
                                            <p className={`mt-1 text-xs ${mutedStyle}`}>
                                                Recent execution history
                                            </p>
                                        </div>
                                        <span className={`text-xs ${mutedStyle}`}>
                                            {ResctCronLogs.length} executions
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-3">
                                        {ResctCronLogs?.length === 0 ? (
                                            <div className="flex flex-col items-center justify-center py-10 text-center">
                                                <div className="mb-3 rounded-full bg-gray-500/10 p-3">
                                                    <span className="text-xl">📋</span>
                                                </div>
                                                <p className={`text-sm font-medium ${headingStyle}`}>
                                                    No automation activity yet
                                                </p>
                                                <p className={`mt-1 text-xs ${mutedStyle}`}>
                                                    Your job execution history will appear here.
                                                </p>
                                            </div>
                                        ) : (
                                            ResctCronLogs.map((logs: any, idx: number) => {
                                                const isSuccess =
                                                    logs?.status?.toLowerCase() === "success";

                                                return (
                                                    <div
                                                        key={logs?.id ?? idx}
                                                        className={`flex flex-col gap-3 rounded-lg border p-4 transition-colors sm:flex-row sm:items-center sm:justify-between ${isSuccess
                                                            ? "border-green-500/20 bg-green-500/[0.03]"
                                                            : "border-red-500/20 bg-red-500/[0.03]"
                                                            }`}
                                                    >
                                                        <div className="flex min-w-0 items-start gap-3">
                                                            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${isSuccess
                                                                ? "bg-green-500/10 text-green-400"
                                                                : "bg-red-500/10 text-red-400"
                                                                }`}>
                                                                {isSuccess ? "✓" : "!"}
                                                            </div>

                                                            <div className="min-w-0">
                                                                <p className={`truncate text-sm font-semibold ${headingStyle}`}>
                                                                    {logs?.job_name || "Automation Job"}
                                                                </p>

                                                                <p className={`mt-1 text-xs ${mutedStyle}`}>
                                                                    {logs?.Timestamp
                                                                        ? Timestamp(logs.Timestamp)
                                                                        : "Time unavailable"}
                                                                </p>

                                                                <p className={`mt-2 break-words text-xs ${mutedStyle}`}>
                                                                    {logs?.message || "No execution details available"}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <span className={`w-fit shrink-0 rounded-full px-3 py-1 text-xs font-medium ${isSuccess
                                                            ? "bg-green-500/10 text-green-400"
                                                            : "bg-red-500/10 text-red-400"
                                                            }`}>
                                                            {isSuccess ? "● Success" : "● Failed"}
                                                        </span>
                                                    </div>
                                                );
                                            })
                                        )}
                                    </div>
                                </div>

                            </div>

                        </div>

                    </div>

                </main>

            </div>
        </>
    )
}

export default CronJobs
