import React from "react";
import ColorBox from "./ColorBox";

const ColorPicker = ({ selectedColor, onColorChange }) => {
	const colors = [
		{ key: "red", label: "Đỏ" },
		{ key: "blue", label: "Xanh" },
		{ key: "yellow", label: "Vàng" },
	];

	return (
		<div className="exercise">
			<h2>Bài 2: Color Picker</h2>
			<p>
				Có 3 nút: Đỏ, Xanh, Vàng. Khi nhấn vào nút nào thì hiển thị một
				ô vuông với màu tương ứng. Tạo component ColorBox nhận props
				color để hiển thị ô màu.
			</p>

			<div className="color-buttons">
				{colors.map((color) => (
					<button
						key={color.key}
						onClick={() => onColorChange(color.key)}>
						{color.label}
					</button>
				))}
			</div>

			<ColorBox color={selectedColor} />
		</div>
	);
};

export default ColorPicker;
