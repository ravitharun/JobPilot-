import {

  FiSettings,
  FiSearch,
  FiMapPin,
  FiBriefcase,
  FiClock,
  FiCheckCircle,
  FiZap,
} from "react-icons/fi"
import MainSidebar from "../Components/MainSidebar"
import Headers from "../Components/Headers"
import MobileNavigation from "../Components/MobileNav"
import { useDispatch, useSelector } from "react-redux";
import { UpdateNaviagtion } from "../Store/Navigation";
import { Link, useNavigate } from "react-router-dom";
import { applications_ApplyLimit, JOB_EXP, user, User_JobPrefence } from "../Components/Local";
import { useState } from "react";
import { toast, Toaster } from "sonner";
import api from "../Components/ApiInsstance";
import { FaPause, FaPlay, FaUser, FaUserEdit } from "react-icons/fa";
import { Toast } from "../Components/Toast";
import { CheckReload } from "../Components/Reload";

function JobAutomation() {

  const Theme = useSelector((state: any) => state.counter.value);
  useSelector((state: any) => state.navigationPages.value);
  const updatenavigationPages = useDispatch();

  const [jobrole, setjobrole] = useState<string>(User_JobPrefence?.PreferredJobRole || "");
  const [prefedLocation, setprefedLocation] = useState<string>(User_JobPrefence?.PreferredLocation || "");
  const [exp, setexp] = useState<string>(User_JobPrefence?.ExperienceLevel || "");
  const [DailyApplicationlmt, setDailyApplicationlmt] = useState<string>(User_JobPrefence?.DailyApplicationLimit || "");


  CheckReload()

  const handelEditPrefence = async () => {

    if (!user?.ApplicationuserId) {

      toast.info("Some Thing Went Wrong.")
      return window.location.href = "/login"
    }

    const jobautodata = {
      userApplicationId: user?.ApplicationuserId,
      PreferredJobRole: jobrole,
      PreferredLocation: prefedLocation,
      ExperienceLevel: exp,
      WorkMode: "workMode",
      ExpectedSalary: "expectedSalary",
      DailyApplicationLimit: DailyApplicationlmt,
    };
    try {
      const response = await api.put("/AppSettings/update/JobPrefence", jobautodata)
      console.log(response.status, "Check the api")
      console.log(response.data.message, "Check the api")

      toast.success(response.data.message)
    } catch (error: any) {
      return Toast({

        message: error?.response.data.message,
        status: error?.response.status,
        type: "Error"

      })
    }


  }

  const [isAutomationStart, setisAutomationStart] = useState<boolean>(false);
  // automation logic 
  const navaigate = useNavigate()
  const HandelStart = async () => {


    setisAutomationStart((prev) => !prev);

    try {
      const response_Automation = await api.get("/Automation/Start", {
        params: {
          "userid": user?.ApplicationuserId
        }
      })

      console.log(response_Automation, "response_Automation CHeck");

    } catch (error) {

    }


  }
  return (
    <>
      <div
        className={`min-h-screen ${Theme
          ? "bg-slate-950 text-slate-100"
          : "bg-slate-50 text-slate-800"
          }`}
      >
        <MainSidebar />
        <MobileNavigation />
        <Toaster theme="system" richColors></Toaster>

        <main className="lg:ml-64">
          <Headers />

          <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">

            {/* Page Header */}



            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="mb-1 flex items-center gap-2">
                  <FiZap
                    className={Theme ? "text-white" : "text-slate-900"}
                    size={18}
                  />

                  <span className="text-sm font-medium text-slate-500">
                    Automation
                  </span>
                </div>

                <h1
                  className={`text-2xl font-bold ${Theme ? "text-white" : "text-slate-900"
                    }`}
                >
                  Job Automation
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage your automated job search and applications.
                </p>
              </div>

              <Link to="/Settings" onClick={() => updatenavigationPages(UpdateNaviagtion("Settings"))}>
                <button
                  className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-sm transition ${Theme
                    ? "border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                >
                  <FiSettings size={17} />
                  Settings
                </button>
              </Link>

            </div>



            <div
              className={`rounded-xl border p-5 shadow-sm transition-all ${Theme
                ? "border-slate-700 bg-slate-900 hover:bg-slate-800"
                : "border-slate-200 bg-white hover:shadow-md"
                }`}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${Theme ? "bg-blue-500/10" : "bg-blue-50"
                      }`}
                  >
                    <FaUser
                      className={Theme ? "text-blue-400" : "text-blue-600"}
                      size={21}
                    />
                  </div>

                  <div>
                    <h3
                      className={`text-base font-semibold ${Theme ? "text-white" : "text-slate-900"
                        }`}
                    >
                      Update Profile
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      Keep your Naukri profile updated to improve job visibility.
                    </p>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    navaigate("/naukri/update-profile");
                    updatenavigationPages(UpdateNaviagtion("Update Profile"));
                  }}
                  className={`flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition whitespace-nowrap ${Theme
                    ? "bg-blue-600 text-white hover:bg-blue-500"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                >
                  <FaUserEdit size={16} />
                  Update Profile
                </button>

              </div>
            </div>


            {/* Automation Status */}
            <section className="rounded-2xl bg-slate-900 p-5 text-white shadow-sm sm:p-6">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                    <span className="text-sm font-medium text-emerald-300">
                      Automation Active
                    </span>
                  </div>

                  <h2 className="text-xl font-bold sm:text-2xl">
                    Your job search is running
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    JobPilot is currently searching for matching jobs.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"

                    onClick={HandelStart}
                  >

                    {isAutomationStart ?

                      <>
                        <FaPause />
                        Stop
                      </>
                      :

                      <>

                        <FaPlay size={16} />
                        Start
                      </>

                    }
                  </button>

                  {/* <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800">
                    <FiPlay size={16} />
                    Restart
                  </button> */}
                </div>

              </div>
            </section>

            {/* Automation Stats */}
            <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">

              {/* Jobs Found */}
              <div
                className={`rounded-2xl border p-5 shadow-sm ${Theme
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-white"
                  }`}
              >
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${Theme
                    ? "bg-slate-800 text-slate-200"
                    : "bg-slate-100 text-slate-700"
                    }`}
                >
                  <FiSearch size={19} />
                </div>

                <p className="text-sm text-slate-500">
                  Jobs Found
                </p>

                <h3
                  className={`mt-1 text-2xl font-bold ${Theme ? "text-white" : "text-slate-900"
                    }`}
                >
                  248
                </h3>
              </div>

              {/* Applications */}
              <div
                className={`rounded-2xl border p-5 shadow-sm ${Theme
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-white"
                  }`}
              >
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${Theme
                    ? "bg-slate-800 text-slate-200"
                    : "bg-slate-100 text-slate-700"
                    }`}
                >
                  <FiBriefcase size={19} />
                </div>

                <p className="text-sm text-slate-500">
                  Applications
                </p>

                <h3
                  className={`mt-1 text-2xl font-bold ${Theme ? "text-white" : "text-slate-900"
                    }`}
                >
                  42
                </h3>
              </div>

              {/* Pending */}
              <div
                className={`rounded-2xl border p-5 shadow-sm ${Theme
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-white"
                  }`}
              >
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${Theme
                    ? "bg-slate-800 text-slate-200"
                    : "bg-slate-100 text-slate-700"
                    }`}
                >
                  <FiClock size={19} />
                </div>

                <p className="text-sm text-slate-500">
                  Pending
                </p>

                <h3
                  className={`mt-1 text-2xl font-bold ${Theme ? "text-white" : "text-slate-900"
                    }`}
                >
                  18
                </h3>
              </div>

              {/* Successful */}
              <div
                className={`rounded-2xl border p-5 shadow-sm ${Theme
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-white"
                  }`}
              >
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${Theme
                    ? "bg-slate-800 text-slate-200"
                    : "bg-slate-100 text-slate-700"
                    }`}
                >
                  <FiCheckCircle size={19} />
                </div>

                <p className="text-sm text-slate-500">
                  Successful
                </p>

                <h3
                  className={`mt-1 text-2xl font-bold ${Theme ? "text-white" : "text-slate-900"
                    }`}
                >
                  31
                </h3>
              </div>

            </section>

            {/* Bottom Content */}
            {/* Automation Preferences */}
            <section
              className={`min-w-0 overflow-hidden rounded-2xl border shadow-sm xl:col-span-2 ${Theme
                ? "border-slate-700 bg-slate-900"
                : "border-slate-200 bg-white"
                }`}
            >
              {/* Header */}
              <div
                className={`flex items-center justify-between border-b px-5 py-4 sm:px-6 ${Theme ? "border-slate-700" : "border-slate-100"
                  }`}
              >
                <div>
                  <h3
                    className={`font-bold ${Theme ? "text-white" : "text-slate-900"
                      }`}
                  >
                    Automation Preferences
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Define which jobs JobPilot should search for.
                  </p>
                </div>

                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${Theme ? "bg-slate-800" : "bg-slate-100"
                    }`}
                >
                  <FiSettings
                    className={Theme ? "text-slate-300" : "text-slate-600"}
                    size={19}
                  />
                </div>
              </div>

              {/* Preferences */}
              <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
                {/* Job Role */}
                <div className="min-w-0">
                  <label
                    htmlFor="job-role"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400"
                  >
                    Job Role
                  </label>

                  <div
                    className={`flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-blue-500 ${Theme
                      ? "border-slate-700 bg-slate-800"
                      : "border-slate-200 bg-slate-50"
                      }`}
                  >
                    <FiBriefcase className="shrink-0 text-slate-400" size={17} />

                    <input
                      id="job-role"
                      type="text"
                      value={jobrole}
                      placeholder="e.g. Java Developer"
                      onChange={(e) => setjobrole(e.target.value)}
                      className={`w-full min-w-0 bg-transparent py-3 text-sm font-medium outline-none ${Theme ? "text-slate-200" : "text-slate-700"
                        }`}
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="min-w-0">
                  <label
                    htmlFor="job-location"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400"
                  >
                    Preferred Location
                  </label>

                  <div
                    className={`flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-blue-500 ${Theme
                      ? "border-slate-700 bg-slate-800"
                      : "border-slate-200 bg-slate-50"
                      }`}
                  >
                    <FiMapPin className="shrink-0 text-slate-400" size={17} />

                    <input
                      id="job-location"
                      type="text"
                      value={prefedLocation}
                      placeholder="e.g. Bengaluru"

                      // onChange={handelForm}
                      onChange={(e) => setprefedLocation(e.target.value)}
                      className={`w-full min-w-0 bg-transparent py-3 text-sm font-medium outline-none ${Theme ? "text-slate-200" : "text-slate-700"
                        }`}
                    />
                  </div>
                </div>

                {/* Experience */}
                <div className="min-w-0">
                  <label
                    htmlFor="job-experience"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400"
                  >
                    Experience Level
                  </label>

                  <div
                    className={`flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-blue-500 ${Theme
                      ? "border-slate-700 bg-slate-800"
                      : "border-slate-200 bg-slate-50"
                      }`}
                  >
                    <FiBriefcase className="shrink-0 text-slate-400" size={17} />

                    <select
                      id="job-experience"
                      value={exp}
                      onChange={(e) => setexp(e.target.value)}
                      className={`w-full min-w-0 appearance-none bg-transparent py-3 text-sm font-medium outline-none ${Theme ? "text-slate-200" : "text-slate-700"
                        }`}
                    >


                      {JOB_EXP.map((exp, idx) => (
                        <option value={exp} key={idx} className="text-black bg-white">
                          {exp}{exp === "Fresher" ? "" : " years"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Daily Application Limit */}
                <div className="min-w-0">
                  <label
                    htmlFor="daily-limit"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400"
                  >
                    Daily Application Limit
                  </label>

                  <div
                    className={`flex items-center gap-3 rounded-xl border px-4 transition focus-within:border-blue-500 ${Theme
                      ? "border-slate-700 bg-slate-800"
                      : "border-slate-200 bg-slate-50"
                      }`}
                  >
                    <FiCheckCircle className="shrink-0 text-slate-400" size={17} />

                    <select
                      id="daily-limit"
                      value={String(DailyApplicationlmt)}

                      className={`w-full min-w-0 appearance-none bg-transparent py-3 text-sm font-medium outline-none ${Theme ? "text-slate-200" : "text-slate-700"
                        }`}
                      onChange={(e) => setDailyApplicationlmt(e.target.value)}
                    >
                      {/* <option value="">Not configured</option> */}

                      {applications_ApplyLimit.map((limit, idx) => (
                        <option value={String(limit)} key={idx} className="text-black bg-white">
                          {limit} applications
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div
                className={`flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 ${Theme ? "border-slate-700" : "border-slate-100"
                  }`}
              >
                <p className="text-xs text-slate-400">
                  Preferences are loaded from your saved application settings.
                </p>

                <button
                  type="button"
                  onClick={handelEditPrefence}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <FiSettings size={16} />
                  Edit Preferences
                </button>
              </div>
            </section>
            <div className="w-full space-y-4">
              {/* Header */}
              <div
                className={`rounded-xl border px-5 py-4 ${Theme
                  ? "border-slate-700 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-900"
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h1
                      className={`text-xl font-bold ${Theme ? "text-white" : "text-slate-900"
                        }`}
                    >
                      Logs
                    </h1>

                    <p
                      className={`mt-1 text-sm ${Theme ? "text-slate-400" : "text-slate-500"
                        }`}
                    >
                      Monitor application activity and events
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${Theme
                      ? "bg-slate-800 text-slate-300"
                      : "bg-slate-100 text-slate-600"
                      }`}
                  >
                    6 Logs
                  </span>
                </div>
              </div>

              {/* Logs */}
              <div
                className={`w-full overflow-hidden rounded-xl border ${Theme
                  ? "border-slate-700 bg-slate-900"
                  : "border-slate-200 bg-white"
                  }`}
              >
                {[
                  {
                    time: "10:42:18 AM",
                    type: "SUCCESS",
                    message: "Application submitted successfully",
                    job: "Java Developer — Infosys",
                  },
                  {
                    time: "10:41:52 AM",
                    type: "INFO",
                    message: "Job found and added to application queue",
                    job: "Spring Boot Developer — TCS",
                  },
                  {
                    time: "10:40:31 AM",
                    type: "SUCCESS",
                    message: "Application submitted successfully",
                    job: "Full Stack Developer — Accenture",
                  },
                  {
                    time: "10:39:14 AM",
                    type: "INFO",
                    message: "Searching for matching jobs",
                    job: "Java / Spring Boot — Bengaluru",
                  },
                  {
                    time: "10:37:46 AM",
                    type: "WARNING",
                    message: "Job skipped because salary did not match preference",
                    job: "Software Engineer — Wipro",
                  },
                  {
                    time: "10:35:22 AM",
                    type: "ERROR",
                    message: "Failed to submit application",
                    job: "Java Developer — Cognizant",
                  },
                ].map((log, index) => (
                  <div
                    key={index}
                    className={`flex flex-col gap-3 border-b px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between ${Theme
                      ? "border-slate-800 hover:bg-slate-800/50"
                      : "border-slate-100 hover:bg-slate-50"
                      }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-1 text-[10px] font-bold ${log.type === "SUCCESS"
                            ? Theme
                              ? "bg-emerald-500/10 text-emerald-400"
                              : "bg-emerald-50 text-emerald-600"
                            : log.type === "ERROR"
                              ? Theme
                                ? "bg-red-500/10 text-red-400"
                                : "bg-red-50 text-red-600"
                              : log.type === "WARNING"
                                ? Theme
                                  ? "bg-amber-500/10 text-amber-400"
                                  : "bg-amber-50 text-amber-600"
                                : Theme
                                  ? "bg-blue-500/10 text-blue-400"
                                  : "bg-blue-50 text-blue-600"
                            }`}
                        >
                          {log.type}
                        </span>

                        <p
                          className={`text-sm font-medium ${Theme
                            ? "text-slate-200"
                            : "text-slate-800"
                            }`}
                        >
                          {log.message}
                        </p>
                      </div>

                      <p
                        className={`mt-1 text-sm ${Theme ? "text-slate-400" : "text-slate-500"
                          }`}
                      >
                        {log.job}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 text-xs ${Theme ? "text-slate-500" : "text-slate-400"
                        }`}
                    >
                      {log.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </main>
      </div>
    </>

  )
}

export default JobAutomation

