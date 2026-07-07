import { Box } from "@mui/material";
import Slider, { type Settings } from "react-slick";
import { getImage } from "../lib/images";

const settings: Settings = {
  infinite: true,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 4000,
  arrows: false,
  dots: true,
};

interface PhotoSliderProps {
  photos: string[];
  altPrefix: string;
}

export default function PhotoSlider({ photos, altPrefix }: PhotoSliderProps) {
  return (
    <Box sx={{ width: "100%", maxWidth: 520, mx: "auto", ".slick-slide img": { borderRadius: 1 } }}>
      <Slider {...settings}>
        {photos.map((photo, index) => (
          <Box
            key={photo}
            component="img"
            src={getImage(photo)}
            alt={`${altPrefix} ${index + 1}`}
            loading="lazy"
            sx={{ width: "100%" }}
          />
        ))}
      </Slider>
    </Box>
  );
}
