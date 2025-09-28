"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const images = ["/ss1.png", "/ss2.png", "/ss3.png"];

export default function SlideshowApp() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((index - 1 + images.length) % images.length);
  const next = () => setIndex((index + 1) % images.length);

  return (
    <div className="p-6 flex flex-col items-center">
      <Card className="w-[420px]">
        <CardHeader>
          <CardTitle>Image Slideshow</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <img
            src={images[index]}
            alt={`Slide ${index + 1}`}
            className="rounded-md shadow"
          />
          <div className="flex gap-4">
            <Button onClick={prev}>Previous</Button>
            <Button onClick={next}>Next</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
