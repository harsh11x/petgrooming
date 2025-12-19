import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle } from "@/components/icons"

const faqCategories = [
  {
    category: "Booking & Appointments",
    questions: [
      {
        question: "How do I book an appointment?",
        answer:
          "You can book an appointment through our website by clicking the 'Book Now' button, or by calling us at (555) 123-4567. Our online booking system is available 24/7 and shows real-time availability.",
      },
      {
        question: "What is your cancellation policy?",
        answer:
          "We require at least 24 hours notice for cancellations. Cancellations made within 24 hours of the appointment may be subject to a cancellation fee of 50% of the service cost. No-shows will be charged the full service price.",
      },
      {
        question: "Can I request a specific groomer?",
        answer:
          "When booking online, you can select your preferred groomer from our team. If they are not available at your chosen time, we will show you alternative times or suggest other qualified groomers.",
      },
      {
        question: "Do you offer same-day appointments?",
        answer:
          "Same-day appointments are available based on groomer availability. We recommend calling us directly for same-day bookings as our schedule can change throughout the day.",
      },
    ],
  },
  {
    category: "Services & Pricing",
    questions: [
      {
        question: "How are prices determined?",
        answer:
          "Our prices are based on your pet's size, coat condition, and the services requested. During your first visit, we will assess your pet and provide an accurate quote. Size categories are: Small (under 20 lbs), Medium (20-40 lbs), Large (40-70 lbs), and Extra Large (over 70 lbs).",
      },
      {
        question: "What's included in a full grooming package?",
        answer:
          "Our full grooming package includes a bath with premium shampoo and conditioner, blow-dry, breed-specific haircut, nail trim and filing, ear cleaning, teeth brushing, and finishing touches like cologne and a bandana or bow.",
      },
      {
        question: "Do you groom cats?",
        answer:
          "Yes! We have groomers specially trained in feline grooming. Our cat grooming services include gentle bathing, mat removal, nail trimming, and sanitary trims. We use a calm approach to ensure a stress-free experience for your kitty.",
      },
      {
        question: "What products do you use?",
        answer:
          "We use only high-quality, pet-safe products from trusted brands. We offer hypoallergenic and sensitive skin options for pets with allergies. Please let us know about any sensitivities during booking.",
      },
    ],
  },
  {
    category: "Pet Requirements",
    questions: [
      {
        question: "What vaccinations are required?",
        answer:
          "For the safety of all pets, we require proof of current Rabies vaccination for dogs and cats. We also recommend (but do not require) DHPP for dogs and FVRCP for cats. Vaccination records should be provided before the first appointment.",
      },
      {
        question: "Can you groom aggressive pets?",
        answer:
          "We can work with many pets that have behavior challenges. Please inform us about any aggression history when booking. Our Fear Free certified groomers are trained in gentle handling techniques. In some cases, we may recommend a veterinary groomer for your pets safety.",
      },
      {
        question: "What age can puppies/kittens be groomed?",
        answer:
          "Puppies and kittens can start basic grooming as early as 8-10 weeks old. We recommend starting with our 'First Groom' package designed to create positive associations with grooming. Early exposure helps pets become comfortable with the grooming process.",
      },
    ],
  },
  {
    category: "During Your Visit",
    questions: [
      {
        question: "Can I stay and watch during the grooming?",
        answer:
          "While we understand the desire to stay, we find that pets tend to behave better when their owners are not present. We are happy to send photo updates during the session and you are welcome to call for updates anytime.",
      },
      {
        question: "How long does grooming take?",
        answer:
          "Grooming times vary based on the service and pet size. A basic bath takes 45-60 minutes, while a full grooming package can take 2-3 hours. We will provide an estimated completion time when you drop off your pet.",
      },
      {
        question: "What if my pet has mats or tangles?",
        answer:
          "Minor mats can be brushed out during the grooming process. Severe matting may require additional time and cost, or in extreme cases, a shave-down may be recommended for your pets comfort. We will discuss options with you before proceeding.",
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Frequently Asked Questions</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Find answers to common questions about our services, booking, and policies.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="mt-12 space-y-8">
          {faqCategories.map((category) => (
            <div key={category.category}>
              <h2 className="mb-4 text-xl font-semibold text-foreground">{category.category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((faq, index) => (
                  <AccordionItem key={index} value={`${category.category}-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <Card className="mt-12">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center md:flex-row md:text-left">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground">Still have questions?</h3>
              <p className="text-muted-foreground">We are here to help. Contact our friendly support team.</p>
            </div>
            <Button asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
