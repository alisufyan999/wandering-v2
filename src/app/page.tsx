import Image from "next/image";
import HomeBanner from "@/components/HomeBanner/HomeBanner";
import GrowingStudy from "@/components/growingstudy/GrowingStudy";

export default function Home() {
  return (
    <>
      <HomeBanner />
      <GrowingStudy />
    </>
  );
}
