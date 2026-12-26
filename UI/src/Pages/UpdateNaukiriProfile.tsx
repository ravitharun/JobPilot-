
import { useState } from "react";
import { Toaster } from "sonner";
import MainSidebar from "../Components/MainSidebar";
import MobileNavigation from "../Components/MobileNav";
import Headers from "../Components/Headers";
import { useDispatch, useSelector } from "react-redux";
import { UpdateNaviagtion } from "../Store/Navigation";
import { useNavigate } from "react-router-dom";
import {
    FaUser,
    FaFileAlt,
    FaBriefcase,
    FaMapMarkerAlt,
    FaUpload,
    FaClock,
    FaPlay,
    FaCalendarAlt,
    FaTimes
} from "react-icons/fa";
import axios from "axios";
import api from "../Components/ApiInsstance";
import { user } from "../Components/Local";

function UpdateNaukiriProfile() {

    const Theme = useSelector((state: any) => state.counter.value);
    const updatenavigationPages = useDispatch();
    const navigate = useNavigate();




    const [ScheduleFrequency, setScheduleFrequency] = useState("")
    const [StartTime, setStartTime] = useState("")
    const [EndTime, setEndTime] = useState("")
    const [RunOn, setRunOn] = useState("")
    const [CustomCronJob, setCustomCronJob] = useState("")
    const [TimeZone, setTimeZone] = useState("Asia/Kolkata")
    const [showSchedule, setShowSchedule] = useState(false);

    const inputStyle = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${Theme
        ? "border-slate-700 bg-slate-950 text-white placeholder-slate-500 focus:border-blue-500"
        : "border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:border-blue-500"
        }`;

    const labelStyle = `mb-2 block text-sm font-medium ${Theme ? "text-slate-300" : "text-slate-700"
        }`;

    const cardStyle = `rounded-2xl border p-5 sm:p-6 ${Theme
        ? "border-slate-800 bg-slate-900"
        : "border-slate-200 bg-white shadow-sm"
        }`;

    const headingStyle = `text-lg font-semibold ${Theme ? "text-white" : "text-slate-900"
        }`;

    const SectionTitle = ({ icon, title, description }: any) => (
        <div className="mb-6 flex items-center gap-3">
            <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${Theme ? "bg-blue-500/10 text-blue-400" : "bg-blue-50 text-blue-600"
                }`}>
                {icon}
            </div>
            <div>
                <h2 className={headingStyle}>{title}</h2>
                <p className="mt-1 text-xs text-slate-500">{description}</p>
            </div>
        </div>
    );

    const InputField = ({ label, placeholder, type = "text" }: any) => (
        <div>
            <label className={labelStyle}>{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                className={inputStyle}
            />
        </div>
    );

    const HandelProfileUpdate = async () => {


        try {

            const response = await axios.post("http://localhost:8080/api/Automation/naukri/ProfileUpdate")
            console.log(response)

        } catch (error: any) {
            console.log(error)

        }
    }



    const CreatenewCronjob = async (e: any) => {

        try {
            e.preventDefault()

            const cronshudle = {
                ScheduleFrequency,
                CustomCronJob,
                StartTime, EndTime,
                "RunON": RunOn,
                TimeZone,
                "userid": user?.ApplicationuserId
            }
            console.log(cronshudle)
            if (!cronshudle.ScheduleFrequency || !cronshudle.StartTime || !cronshudle.EndTime || !RunOn || !TimeZone
            ) {


                return alert("fill the required Inputs")
            }
            const response = await api.post("/Automation/naukiri/CronSchedule", cronshudle)
            console.log(response)
        } catch (error) {


            console.log(error)
        }
    }
    return (
        <>





            <div className={`min-h-screen ${Theme ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"
                }`}>
                <MainSidebar />
                <MobileNavigation />
                <Toaster theme="system" richColors />

                <main className="lg:ml-64">
                    <Headers />

                    <div className="space-y-6 px-4 py-6 sm:px-6 lg:px-8">


                        {/* Page Header */}
                        <div>
                            <button
                                onClick={() => {
                                    navigate("/Automation");
                                    updatenavigationPages(UpdateNaviagtion("Job Automation"));
                                }}
                                className="mb-4 text-sm font-medium text-blue-500 hover:text-blue-600"
                            >
                                ← Back to Job Automation
                            </button>

                            <h1 className={`text-2xl font-bold ${Theme ? "text-white" : "text-slate-900"
                                }`}>
                                Naukri Profile Automation
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Manage your profile details and automate profile updates.
                            </p>
                        </div>
                        {/* Automation Schedule */}
                        <section className={cardStyle}>
                            <SectionTitle
                                icon={<FaClock size={19} />}
                                title="Automation Schedule"
                                description="Configure when your Naukri profile automation should run"
                            />

                            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                                <div>
                                    <h3 className={headingStyle}>
                                        Profile Update Scheduler
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Schedule automatic profile updates using cron timing.
                                    </p>
                                    <p className="mt-2 text-xs font-medium text-blue-500">
                                        Schedule: Every 24 hours
                                    </p>
                                </div>

                                <button
                                    onClick={() => setShowSchedule(true)}
                                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold ${Theme
                                        ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                                        }`}
                                >
                                    <FaCalendarAlt size={15} />
                                    Configure Schedule
                                </button>

                            </div>

                            <div className={`mt-5 flex flex-col justify-between gap-3 rounded-xl p-4 sm:flex-row sm:items-center ${Theme ? "bg-slate-950" : "bg-slate-50"
                                }`}>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
                                        <FaClock />
                                    </div>
                                    <div>
                                        <p className={headingStyle}>Automation Ready</p>
                                        <p className="text-xs text-slate-500">
                                            Start your scheduled profile updates
                                        </p>
                                    </div>
                                </div>

                                <button
                                    className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                                    onClick={HandelProfileUpdate}
                                >
                                    <FaPlay size={13} />
                                    Start Automation
                                </button>
                            </div>
                        </section>
                        {/* Resume Upload */}
                        <section className={cardStyle}>
                            <SectionTitle
                                icon={<FaUpload size={19} />}
                                title="Resume Management"
                                description="Upload the resume you want to use for your Naukri profile"
                            />

                            <div className={`rounded-xl border-2 border-dashed p-8 text-center ${Theme
                                ? "border-slate-700 bg-slate-950"
                                : "border-slate-300 bg-slate-50"
                                }`}>
                                <FaFileAlt className="mx-auto mb-3 text-3xl text-blue-500" />

                                <h3 className={headingStyle}>Upload Your Resume</h3>

                                <p className="mt-2 text-sm text-slate-500">
                                    PDF or DOCX format (Maximum 5 MB)
                                </p>

                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    className={`mt-5 block w-full text-sm ${Theme ? "text-slate-300" : "text-slate-600"
                                        }`}
                                />
                            </div>
                        </section>

                        {/* Professional Profile */}
                        <section className={cardStyle}>
                            <SectionTitle
                                icon={<FaUser size={19} />}
                                title="Professional Profile"
                                description="Update your Naukri headline and professional summary"
                            />

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <InputField
                                    label="Full Name"
                                    placeholder="Enter your full name"
                                />

                                <InputField
                                    label="Resume Headline"
                                    placeholder="Java Developer | Spring Boot | React | MySQL"
                                />

                                <div className="md:col-span-2">
                                    <label className={labelStyle}>Profile Summary / Bio</label>
                                    <textarea
                                        rows={5}
                                        placeholder="Write your professional summary, technical experience, projects and career objectives..."
                                        className={inputStyle}
                                    />
                                </div>

                                <InputField
                                    label="Current Designation"
                                    placeholder="Manual Tester"
                                />

                                <InputField
                                    label="Current Company"
                                    placeholder="Enter company name"
                                />

                                <InputField
                                    label="Total Experience"
                                    placeholder="0 Years 2 Months"
                                />

                                <InputField
                                    label="Expected Salary"
                                    placeholder="5 LPA"
                                />

                            </div>
                        </section>

                        {/* Skills */}
                        <section className={cardStyle}>
                            <SectionTitle
                                icon={<FaBriefcase size={19} />}
                                title="Technical Skills"
                                description="Manage your skills and preferred job titles"
                            />

                            <div className="space-y-5">
                                <InputField
                                    label="Key Skills"
                                    placeholder="Java, Spring Boot, React, JavaScript, SQL, MySQL"
                                />

                                <InputField
                                    label="Frameworks and Tools"
                                    placeholder="Hibernate, REST APIs, Git, GitHub, Postman, Docker"
                                />

                                <InputField
                                    label="Preferred Job Roles"
                                    placeholder="Java Developer, Java Full Stack, SDE"
                                />
                            </div>
                        </section>

                        {/* Employment */}
                        <section className={cardStyle}>
                            <SectionTitle
                                icon={<FaBriefcase size={19} />}
                                title="Employment Details"
                                description="Update your current employment information"
                            />

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <InputField
                                    label="Employment Type"
                                    placeholder="Full Time"
                                />

                                <InputField
                                    label="Current Job Title"
                                    placeholder="Manual Tester"
                                />

                                <InputField
                                    label="Company Name"
                                    placeholder="Siemens Healthineers"
                                />

                                <InputField
                                    label="Joining Date"
                                    placeholder="Joining Date"
                                    type="date"
                                />

                                <InputField
                                    label="Notice Period"
                                    placeholder="1 Month"
                                />

                            </div>
                        </section>

                        {/* Job Preferences */}
                        <section className={cardStyle}>
                            <SectionTitle
                                icon={<FaMapMarkerAlt size={19} />}
                                title="Job Preferences"
                                description="Set your preferred job locations and experience range"
                            />

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <InputField
                                    label="Preferred Locations"
                                    placeholder="Bangalore, Hyderabad"
                                />

                                <InputField
                                    label="Preferred Job Roles"
                                    placeholder="Java Developer, SDE, Java Full Stack"
                                />

                                <InputField
                                    label="Minimum Experience"
                                    placeholder="0 Years"
                                />

                                <InputField
                                    label="Maximum Experience"
                                    placeholder="2 Years"
                                />

                                <InputField
                                    label="Employment Preference"
                                    placeholder="Full Time"
                                />

                                <InputField
                                    label="Work Mode"
                                    placeholder="Onsite / Hybrid / Remote"
                                />

                            </div>
                        </section>

                        {/* Schedule Popup */}

                        {showSchedule && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
                                <div className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${Theme ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white"
                                    }`}>

                                    {/* Header */}
                                    <div className="mb-6 flex items-center justify-between">
                                        <div>
                                            <h2 className={headingStyle}>Cron Job Schedule</h2>
                                            <p className="mt-1 text-xs text-slate-500">
                                                Configure your automation timing
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setShowSchedule(false)}
                                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-800 hover:text-white"
                                        >
                                            <FaTimes />
                                        </button>
                                    </div>

                                    <form>

                                        <div className="space-y-5">

                                            {/* Frequency */}
                                            <div>
                                                <label className={labelStyle}>Schedule Frequency *</label>
                                                <select className={inputStyle} defaultValue="3hours"

                                                    required

                                                    onChange={(e) => setScheduleFrequency(e.target.value)}

                                                >
                                                    <option value="hourly">Every hour</option>
                                                    <option value="3hours">Every 3 hours</option>
                                                    <option value="6hours">Every 6 hours</option>
                                                    <option value="daily">Every day</option>
                                                    <option value="weekly">Every week</option>
                                                    <option value="custom">Custom Cron</option>
                                                </select>
                                            </div>

                                            {/* Time Range - Flex */}
                                            <div>
                                                <label className={labelStyle}>Automation Time Range *</label>

                                                <div className="mt-2 flex items-center gap-3">
                                                    <div className="min-w-0 flex-1">
                                                        <label className="mb-2 block text-xs text-slate-500">
                                                            Start Time
                                                        </label>
                                                        <input
                                                            type="time"
                                                            defaultValue="09:00"
                                                            required
                                                            className={`${inputStyle} w-full [color-scheme:dark]`}
                                                            style={{ colorScheme: Theme ? "dark" : "light" }}
                                                            onChange={(e) => setStartTime(e.target.value)}

                                                        />
                                                    </div>

                                                    <div className="mt-6 text-slate-500">To</div>

                                                    <div className="min-w-0 flex-1">
                                                        <label className="mb-2 block text-xs text-slate-500">
                                                            End Time *
                                                        </label>
                                                        <input
                                                            required
                                                            type="time"
                                                            defaultValue="18:00"
                                                            className={`${inputStyle} w-full`}
                                                            style={{ colorScheme: Theme ? "dark" : "light" }}
                                                            onChange={(e) => setEndTime(e.target.value)}

                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Run Days */}
                                            <div>
                                                <label className={labelStyle}>Run On *</label>
                                                <select className={inputStyle} defaultValue="weekdays"
                                                    required
                                                    onChange={(e) => setRunOn(e.target.value)}

                                                >
                                                    <option value="daily">Every day</option>
                                                    <option value="weekdays">Monday - Friday</option>
                                                    <option value="weekends">Saturday - Sunday</option>
                                                </select>
                                            </div>

                                            {/* Cron Expression */}
                                            <div>
                                                <label className={labelStyle}>Custom Cron Expression (optional)</label>
                                                <input
                                                    type="text"
                                                    placeholder="0 0 */3 * * *"
                                                    className={inputStyle}
                                                    onChange={(e) => setCustomCronJob(e.target.value)}
                                                />
                                                <p className="mt-2 text-xs text-slate-500">
                                                    Example: 0 0 */3 * * * (every 3 hours)
                                                </p>
                                            </div>

                                            {/* Timezone */}
                                            <div>
                                                <label className={labelStyle}>Time Zone *</label>
                                                <input
                                                    type="text"
                                                    value="Asia/Kolkata"
                                                    required
                                                    readOnly
                                                    onChange={(e) => setTimeZone(e.target.value)}
                                                    className={inputStyle}
                                                />
                                            </div>

                                        </div>



                                        {/* Footer */}
                                        <div className="mt-7 flex flex-wrap justify-end gap-3">
                                            <button
                                                onClick={() => setShowSchedule(false)}
                                                className={`rounded-xl border px-5 py-2.5 text-sm font-semibold ${Theme
                                                    ? "border-slate-700 text-slate-300"
                                                    : "border-slate-200 text-slate-600"
                                                    }`}
                                            >
                                                Cancel
                                            </button>

                                            <button
                                                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                                                onClick={(e) => CreatenewCronjob(e)}
                                            >
                                                Save Schedule
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}


                    </div>
                </main>
            </div>
        </>
    );
}

export default UpdateNaukiriProfile;
