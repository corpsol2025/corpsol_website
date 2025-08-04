import { Testimonial } from "@/types/testimonial";
import Image from "next/image";

const SingleTestimonial = ({ review }: { review: Testimonial }) => {
  const { name, designation, image, content } = review;
  return (
    <div className="rounded-lg p-9 pt-7.5 bg-[linear-gradient(135deg,#FFE01B40,#FFE01B40)] dark:bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] border border-black/20 dark:border-[rgba(255,224,27,0.1)]">
      <div className="mb-7.5 flex justify-between border-b border-black/20 pb-6 dark:border-[rgba(255,224,27,0.1)]">
        <div>
          <h3 className="mb-1.5 text-metatitle3 text-black dark:text-white">
            {name}
          </h3>
          <p className="text-black dark:text-white">{designation}</p>
        </div>
        <Image width={60} height={50} className="" src={image} alt={name} />
      </div>

      <p className="text-black dark:text-white">{content}</p>
    </div>
  );
};

export default SingleTestimonial;
