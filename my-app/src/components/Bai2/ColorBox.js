import React from "react";

const ColorBox = ({ color }) => {
	const colorMap = {
		red: "#FF0000",
		blue: "#0000FF",
		yellow: "#FFFF00",
	};

	return (
		<div
			className="color-box"
			style={{ backgroundColor: colorMap[color] }}></div>
	);
};

export default ColorBox;
