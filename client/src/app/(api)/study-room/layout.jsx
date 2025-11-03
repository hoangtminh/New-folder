import StreamVideoProvider from "@/hooks/use-stream";
import React from "react";

const StudyRoomLayout = ({ children }) => {
	return <StreamVideoProvider>{children}</StreamVideoProvider>;
};

export default StudyRoomLayout;
