/**
 * Real quotes only. Add one entry per person who has agreed to be quoted.
 * While this list is empty the testimonials section is not shown on the site.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  org?: string;
};

export const testimonials: Testimonial[] = [];
