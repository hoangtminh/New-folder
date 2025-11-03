import { Button } from "@/components/ui/button";
import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Copy, LayoutList, LogOut, Share2 } from "lucide-react";
import React, { useState } from "react";
import VideoGrid from "./video-grid";
import Participants from "./participants";
import {
	CallControls,
	CallParticipantsList,
	PaginatedGridLayout,
	SpeakerLayout,
	useCallStateHooks,
	useParticipantViewContext,
} from "@stream-io/video-react-sdk";
import { cn } from "@/lib/utils";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// const ParticipantDetails = () => {
// 	const { participant } = useParticipantViewContext();
// 	console.log(participant);
// 	const readableTimeSinceJoined = getHumanReadableTimeElapsed(
// 		participant.joinedAt
// 	);
// 	return (
// 		<div title={participant.name}>
// 			<span>{participant.name}</span>
// 			<span>{readableTimeSinceJoined}</span>
// 		</div>
// 	);
// };

const MeetingRoom = () => {
	const [layout, setLayout] = useState("speaker-left");
	const [showParticipants, setShowParticipants] = useState(false);

	const { useParticipants } = useCallStateHooks();
	const participants = useParticipants();

	const CallLayout = () => {
		switch (layout) {
			case "grid":
				return (
					<PaginatedGridLayout
						// participant={participant}
						// 	ParticipantViewUI={ParticipantDetails}
						mirrorLocalParticipantVideo={true}
					/>
				);
			case "speaker-right":
				return (
					<SpeakerLayout
						// participant={participant}
						// ParticipantViewUI={ParticipantDetails}
						participantsBarPosition="left"
						mirrorLocalParticipantVideo={true}
					/>
				);
			default:
				return (
					<SpeakerLayout
						// participant={participant}
						// ParticipantViewUI={ParticipantDetails}
						participantsBarPosition="right"
						mirrorLocalParticipantVideo={true}
					/>
				);
		}
	};

	const handleLeaveRoom = () => {
		stopCamera();
		toast("Đã rời phòng");
		router.push("/study-room");
	};

	const stopCamera = () => {
		if (stream) {
			stream.getTracks().forEach((track) => track.stop());
			setStream(null);
		}
	};

	const copyRoomLink = () => {
		const roomLink = `${window.location.origin}/study-rooms/${activeRoom?.id}`;
		navigator.clipboard.writeText(roomLink);
		toast({
			title: "Đã sao chép",
			description: "Link phòng học đã được sao chép vào clipboard",
		});
	};

	const [activeRoom] = useState({
		id: 4,
		name: "Nhóm học chung",
		description: "Phòng riêng cho nhóm học chung",
		host: "Me",
		participants: 6,
		maxParticipants: 8,
		isPrivate: true,
		createdAt: "1 ngày trước",
		status: "active",
		tags: ["Vật lý", "Lớp 12", "Private"],
	});

	return (
		<div>
			<div className="w-full mb-6">
				{/* Room Header */}
				<Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
					<CardHeader>
						<div className="flex items-center justify-between">
							<div>
								<CardTitle className="text-xl text-cyan-700">
									{activeRoom.name}
								</CardTitle>
								<CardDescription className="text-cyan-600">
									{activeRoom.description}
								</CardDescription>
							</div>
							<div className="flex items-center gap-2">
								<Button
									className={`bg-white border-2 border-cyan-300`}
									variant="outline"
									size="sm"
									onClick={copyRoomLink}
								>
									<Copy className="h-4 w-4 mr-2" />
									Copy link
								</Button>
								<Button variant="outline" size="sm">
									<Share2 className="h-4 w-4 mr-2" />
									Chia sẻ
								</Button>
								<Button
									variant="destructive"
									size="sm"
									onClick={handleLeaveRoom}
								>
									<LogOut className="h-4 w-4 mr-2" />
									Rời phòng
								</Button>
							</div>
						</div>
					</CardHeader>
				</Card>
			</div>
			<div className="flex flex-col justify-center items-center w-full mb-15">
				<div className="flex justify-center size-full max-w-[800px] items-center">
					<CallLayout />
				</div>
				<div
					className={cn("h-[calc(100vh-86px)] hidden ml-2", {
						"show-block": showParticipants,
					})}
				>
					<CallParticipantsList
						onClose={() => setShowParticipants(false)}
					/>
				</div>
				<div className="fixed bottom-0 flex w-full items-center justify-center gap-5">
					<CallControls />
					<DropdownMenu>
						<div className="flex items-center">
							<DropdownMenuTrigger className="cursor-pointer rounded-2xl bg-[#19232d] px-4 py-2 hover:bg-[#4c535b]  ">
								<LayoutList size={20} className="text-white" />
							</DropdownMenuTrigger>
						</div>
						<DropdownMenuContent className="border-dark-1 bg-dark-1 text-white">
							{["Grid", "Speaker-Left", "Speaker-Right"].map(
								(item, index) => (
									<div key={index}>
										<DropdownMenuItem
											onClick={() =>
												setLayout(item.toLowerCase())
											}
										>
											{item}
										</DropdownMenuItem>
										<DropdownMenuSeparator className="border-dark-1" />
									</div>
								)
							)}
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>
		</div>
	);
};

export default MeetingRoom;
