"use client";

import React, { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Book, Play } from "lucide-react";

import { Button } from "../ui/button";
import { useStudy } from "@/hooks/use-study-session";
import StudyMethod from "./prepare-session/study-methods";
import TagSelection from "./prepare-session/tag-selection";
import TaskPlanning from "./prepare-session/task-planning";
import SetNameDescription from "./prepare-session/set-name-description.jsx.jsx";
import Camera from "./camera";
import FocusChart from "./focus-chart";
import StudyProgressPlanning from "./prepare-session/study-progress-planning.jsx";

const PrepareTracking = () => {
	const { startSession } = useStudy();

	return (
		<Card className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200">
			<CardHeader>
				<CardTitle className="flex flex-row items-center gap-2 text-xl text-green-700">
					<Book className="w-5 h-5" />
					Chuẩn bị phiên học
				</CardTitle>
			</CardHeader>
			<CardContent className="w-full flex flex-col justify-center items-center space-y-4 ">
				<div className="flex flex-row gap-4 w-full items-start">
					<div className="flex flex-col w-[60%] p-4 items-center gap-4 bg-white border border-green-400 rounded-lg shadow-md">
						<div>
							<StudyMethod />
							<TagSelection />
						</div>
						<Button
							onClick={startSession}
							className="w-[60%] bg-green-500 hover:bg-green-600 hover:cursor-pointer"
							size="lg"
						>
							<Play className="h-5 w-5 mr-2" />
							Bắt đầu phiên học
						</Button>
					</div>

					<div className="w-[70%]">
						<TaskPlanning />
					</div>
				</div>

				{/* Task Planning */}
				{/* <div className="grid grid-cols-2 gap-3	">
					<SetNameDescription />
					<StudyProgressPlanning />
				</div> */}

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
					{/* Camera Section */}
					<Camera />
					<FocusChart />
				</div>

				{/* Control Buttons */}
			</CardContent>
		</Card>
	);
};

export default PrepareTracking;
