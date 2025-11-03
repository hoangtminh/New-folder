"use client";

import { useState, useEffect } from "react";

import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { StreamCall, StreamTheme } from "@stream-io/video-react-sdk";
import RoomSetUp from "@/components/study-room/room/room-setup";
import MeetingRoom from "@/components/study-room/room/room";
import Loader from "@/components/study-room/Loader";
import { getCallById } from "@/hooks/use-call";

const Room = () => {
	const router = useRouter();
	const { id } = useParams();

	const { user, loading } = useAuth();
	const [isSetUpComplete, setIsSetUpComplete] = useState(false);
	const { call, isCallLoading } = getCallById(id);

	if (isCallLoading) return <Loader />;

	return (
		<div className="space-y-3">
			<StreamCall call={call}>
				<StreamTheme className="light">
					{!isSetUpComplete ? (
						<RoomSetUp setIsSetupComplete={setIsSetUpComplete} />
					) : (
						<MeetingRoom />
					)}
				</StreamTheme>
			</StreamCall>
		</div>
	);
};

export default Room;
