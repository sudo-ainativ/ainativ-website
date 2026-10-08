import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type Testimonial = {
  id: number;
  name: string;
  designation: string;
  company: string;
  testimonial: string;
  avatar?: string;
};

// Replace with real client quotes, names and photos before launch.
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Head of Operations",
    designation: "Operations",
    company: "Logistics company",
    testimonial:
      "Every opportunity came with an owner, the evidence behind it and a clear next step. Our review meetings got shorter and the decisions stuck.",
  },
  {
    id: 2,
    name: "Chief Risk Officer",
    designation: "Risk",
    company: "Financial services firm",
    testimonial:
      "We could see what was assumed, what was proven and who had to sign off. That made the conversation with our security team straightforward.",
  },
  {
    id: 3,
    name: "VP Technology",
    designation: "Technology",
    company: "Healthcare provider",
    testimonial:
      "A “not yet” arrived with its reasons and what would change it. We stopped debating opinions and started closing gaps.",
  },
  {
    id: 4,
    name: "Procurement Lead",
    designation: "Procurement",
    company: "Manufacturer",
    testimonial:
      "Our review questions about information handling were answered before we asked them twice. It saved weeks on the supplier review.",
  },
  {
    id: 5,
    name: "Director of Strategy",
    designation: "Strategy",
    company: "Retail group",
    testimonial:
      "For the first time our AI ideas sat in one list, with the cost of the change and the people accountable for each one.",
  },
  {
    id: 6,
    name: "General Counsel",
    designation: "Legal",
    company: "Insurance company",
    testimonial:
      "Permitted use was part of every readiness call, not an afterthought. Legal was involved early and only where it mattered.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

const TestimonialList = () => (
  <>
    {testimonials.map((item) => (
      <figure className="gov-quote" key={item.id}>
        <blockquote>
          <p>{item.testimonial}</p>
        </blockquote>
        <figcaption>
          <Avatar className="size-11">
            {item.avatar ? (
              <AvatarImage alt="" className="object-cover" src={item.avatar} />
            ) : null}
            <AvatarFallback className="gov-quote-avatar">
              {initials(item.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="gov-quote-name">{item.name}</p>
            <p className="gov-quote-role">{item.company}</p>
          </div>
        </figcaption>
      </figure>
    ))}
  </>
);

const Testimonials = ({ className }: { className?: string }) => (
  <div
    aria-label="Client testimonials"
    className={cn("gov-marquee", className)}
    role="region"
    tabIndex={0}
  >
    <div className="gov-marquee-track">
      <div className="gov-marquee-group">
        <TestimonialList />
      </div>
      <div aria-hidden="true" className="gov-marquee-group">
        <TestimonialList />
      </div>
    </div>
  </div>
);

export default Testimonials;
