"use client";
import Header from "@/components/Header";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import QuickLink from "@/components/QuickLink";

export default function RegionalConferences() {
    // Default regiona tab - southwest
    const [conference, setConference] = useState("ne");

  return (
    <div className="flex flex-col  items-center justify-center font-sans bg-[#072c5c]">
      <Header page={"events"}></Header>

      <main className="flex flex-1 w-full flex-col items-center bg-white"> 
        {/* Page header section */}
        <div className="w-full bg-[#072c5c] py-14 px-6 flex flex-col items-center text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white">Regional Conferences</h1>
            <p className="text-blue-200 mt-4 max-w-2xl text-base md:text-lg">
                Practice your competition skills before the State Championship!
            </p>
        </div>

        {/* Summary section */}
        <div className="w-full max-w-4xl px-6 py-14 flex flex-col gap-y-14">
            <div>
                <div className="flex flex-col p-6">
                    <p className="text-xl text-[#072c5c] leading-relaxed">
                        Aside from the State Championship in April, Missouri TSA offers Regional Championship Conferences in early Spring for participants to prepare and practice for their competitions. In the past, the Southwest region has consistently hosted a regional conference each year as a qualifying round for the State Championship. Missouri TSA is working towards bringing the regional conferences to the other three regions but as a practice round, not a qualifying round.
                    </p>
                </div>
            </div>
        </div>

        {/* Regions tabs */}
        <div className="flex flex-col w-full justify-center items-center h-full bg-white">
            {/* Tab buttons */}
            <div className="flex flex-row items-center justify-center max-w-[95%]">
                <button className="flex flex-col items-center justify-center w-fit cursor-pointer" onClick={() => setConference("nw")}>
                    <h1 className={"text-xs md:text-2xl px-[5%] md:pt-10 font-bold text-center " + ((conference === "nw") ? "text-black" : "text-zinc-500")}>Northwest Conference</h1>
                    <hr className={"w-full h-1 mt-3 " + ((conference==="nw") ? "bg-blue-500 border-blue-500": "bg-zinc-300 border-zinc-300")}></hr>
                </button>
                <button className="flex flex-col items-center justify-center w-fit cursor-pointer" onClick={() => setConference("ne")}>
                    <h1 className={"text-xs md:text-2xl px-[5%] md:pt-10 font-bold text-center " + ((conference === "ne") ? "text-black" : "text-zinc-500")}>Northeast Conference</h1>
                    <hr className={"w-full h-1 mt-3 " + ((conference==="ne") ? "bg-blue-500 border-blue-500": "bg-zinc-300 border-zinc-300")}></hr>
                </button>
                <button className="flex flex-col items-center justify-center w-fit cursor-pointer" onClick={() => setConference("sw")}>
                    <h1 className={"text-xs md:text-2xl px-[5%] md:pt-10 font-bold text-center " + ((conference === "sw") ? "text-black" : "text-zinc-500")}>Southwest Conference</h1>
                    <hr className={"w-full h-1 mt-3 " + ((conference==="sw") ? "bg-blue-500 border-blue-500": "bg-zinc-300 border-zinc-300")}></hr>
                </button>
                <button className="flex flex-col items-center justify-center w-fit cursor-pointer" onClick={() => setConference("se")}>
                    <h1 className={"text-xs md:text-2xl px-[5%] md:pt-10 font-bold text-center " + ((conference === "se") ? "text-black" : "text-zinc-500")}>Southeast Conference</h1>
                    <hr className={"w-full h-1 mt-3 " + ((conference==="se") ? "bg-blue-500 border-blue-500": "bg-zinc-300 border-zinc-300")}></hr>
                </button>
            </div>

            {/* Northwest content */}
            {(conference === "nw") && 
            <>
                <div className="w-full max-w-4xl flex flex-col gap-y-14 py-15">
                    <div>
                        <div className="w-full flex flex-col md:flex-row">
                            <div className="flex flex-col">
                                <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        The Northwest Conference will be a practice round of competitions for student competitors in the area before the State Championship.
                                    </p>
                                </div>
                                <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        More information coming soon!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
            }

            {/* Northeast content */}
            {(conference === "ne") && 
            <>
                <div className="w-full max-w-4xl flex flex-col gap-y-14 py-15">
                    <div className="w-full flex flex-col md:flex-row">
                        <div className="flex flex-col">
                            <div className="flex flex-col p-6">
                                <p className="text-lg text-[#072c5c] leading-relaxed">
                                    The Northeast Conference will be a practice round of competitions for student competitors in the area before the State Championship.
                                </p>
                            </div>
                            
                            <div>
                                <div className="flex items-center gap-x-3 mb-6 border-l-4 border-red-500 pl-4">
                                    <span className="text-2xl"></span>
                                    <h2 className="text-xl md:text-2xl font-bold text-[#072c5c]">2027 North East Conference</h2>
                                </div>
                                <div className="w-full flex flex-col md:flex-row">
                                    <div className="flex flex-col md:max-w-[70%]">
                                        <div className="flex flex-col p-6">
                                            <p className="text-lg text-[#072c5c] leading-relaxed">
                                                The 2027 Missouri TSA North East Regional Conference will be held on Saturday, February 6th from 7:30 am - 6:00 pm at Holt High School in Wentzville. 
                                            </p>
                                        </div>
                                        <div className="flex flex-col p-6">
                                            <p className="text-lg text-[#072c5c] leading-relaxed">
                                                Register your students by January 22nd!
                                            </p>
                                        </div>
                                        <div className="flex flex-col p-6">
                                            <p className="text-lg text-[#072c5c] leading-relaxed">
                                                For all questions, please email Holt High School's TSA Sponsor Lydia Spoor <a href="mailto:lydiaspoor@wsdr4.org" className="underline text-blue-500">lydiaspoor@wsdr4.org</a> 
                                            </p>
                                        </div>

                                        <div className="flex flex-col p-6 gap-y-5">
                                            <Link target="_blank" href="/pdf/NorthEast_Regional_Conference_Tentative_Schedule.pdf" className="text-xl text-[#072c5c] leading-relaxed text-blue-500 underline">
                                                Conference Tentative Schedule
                                            </Link>
                                        </div>
                                    </div>

                                    <Image
                                        className="h-fit w-fit"
                                        src="/MOTSA_NERegional27_Flyer.png"
                                        alt="FLC"
                                        width={200}
                                        height={20}
                                        priority
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center gap-x-3 my-6 border-l-4 border-red-500 pl-4">
                                    <span className="text-2xl"></span>
                                    <h2 className="text-xl md:text-2xl font-bold text-[#072c5c]">Competition Details</h2>
                                </div>
                                <div className="w-full flex flex-col md:flex-row">
                                    <div className="flex flex-col w-full">
                                        <div className="flex flex-col p-6">
                                            <p className="text-lg text-[#072c5c] leading-relaxed">
                                                Both high school and middle school competitions will be hosted at this conference. However, due to size and time constraints, not all competitions will be offered and some competitions will be run with modified or shortened time frames. These changes will be made to allow students to participate in multiple events during one day but still get a reasonable approximation of their competition experience at state. 
                                            </p>
                                        </div>
                                        <div className="flex flex-col p-6">
                                            <p className="text-lg text-[#072c5c] leading-relaxed">
                                                For competitions that require students to submit a project or portfolio ahead of time and then have interviews for finalists only, they will be judged together regardless of actual event based on their individual rubrics. The top 5-10 projects based on percent of rubric points earned will be invited to a finalist interview and will be announced as the Large Project category division. This will allow students who have the only project entry to gain feedback and experience but not overwhelm our ability to provide judges and still to a reasonable time frame for a single day event. 
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center gap-x-3 my-6 border-l-4 border-red-500 pl-4">
                                    <span className="text-2xl"></span>
                                    <h2 className="text-xl md:text-2xl font-bold text-[#072c5c]">Registrations</h2>
                                </div>
                                <div className="w-full flex flex-col md:flex-row">
                                    <div className="flex flex-col w-full">
                                        <div className="flex flex-col p-6">
                                            <p className="text-lg text-[#072c5c] leading-relaxed">
                                                The registrations cost is $25 per student and no cost for advisors or chaperones that attend. The price includes pizza lunch for all attendees. Registration is open now and closes January 22nd.
                                            </p>
                                        </div>
                                        <div className="grid grid-rows-2 md:grid-cols-2 md:grid-rows-1 md:gap-x-5 gap-y-5 md:gap-y-0 py-10 pb-20">
                                            <QuickLink target={"_blank"} link={"https://docs.google.com/forms/d/e/1FAIpQLSf7NMNpcN38Q0nCVyObgYGfJbPCG4gxjaJGFo_xD3CZAr-fqg/viewform"} label={"High School Registrations"}></QuickLink>
                                            <QuickLink target={"_blank"} link={"https://docs.google.com/forms/d/e/1FAIpQLSdprKPM62fDhf98ZGl7ww8-CYGrxEQ9atCmsQ3p5VD9HV_-lQ/viewform"} label={"Middle School Registration"}></QuickLink>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </>
            }

            {/* Southwest content */}
            {(conference === "sw") && 
            <>
                <div className="w-full max-w-4xl flex flex-col gap-y-14 py-15">

                    <div>
                        <div className="w-full flex flex-col md:flex-row">
                            <div className="flex flex-col">
                                <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        The Southwest Conference is hosted by Springfield Schools District in Springfield, MO each year. This conference will be a qualifying round for students within the Springfield Public Schools District, where competitors must meet a certain criteria in their performance to qualify to attend the State Championship. Other chapters outside of Springfield and inside the Southwest region are welcome to attend this conference and to treat it as a practice round for competitors before the State Championship Conference in April.
                                    </p>
                                </div>
                                <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        The 2027 Southwest MO Conference will be held on Saturday, February 13th at Jarrett STEAM Academy in Springfield, MO. More information on registrations will come soon!
                                    </p>
                                </div>
                                <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        For questions, please reach out to Mrs. Betsy Cannella of Kickapoo High School at <a href="mailto:mecannella@spsmail.org" className="text-blue-500 underline">mecannella@spsmail.org</a>
                                    </p>
                                </div>
                                {/* <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        Thank you to all judges, volunteers, and event coordinators who made this event possible!
                                    </p>
                                </div>
                                <div className="flex flex-col p-6 gap-y-5">
                                    <Link target="_blank" href="https://docs.google.com/forms/d/e/1FAIpQLScZZp5H23GkWJCBhkkbYJJxrmdndv7UFKuurFPOaStAdaHUEg/viewform?usp=preview" className="text-xl text-[#072c5c] leading-relaxed text-blue-500 underline">
                                        Conference Interest Form (must be filled out to receive registration link)
                                    </Link>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </>
            }

            {/* Southeast content */}
            {(conference === "se") && 
            <>
                <div className="w-full max-w-4xl flex flex-col gap-y-14 py-15">
                    <div>
                        <div className="w-full flex flex-col md:flex-row">
                            <div className="flex flex-col">
                                <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        The Southeast Conference will be a practice round of competitions for student competitors in the area before the State Championship.
                                    </p>
                                </div>
                                <div className="flex flex-col p-6">
                                    <p className="text-xl text-[#072c5c] leading-relaxed">
                                        More information coming soon!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </>
            }
        </div>  
      </main>
    </div>
  );
}
