# Developer Portfolio

A modern, responsive portfolio website for developers to showcase their skills, projects, and experience.

## Features

- **Responsive Design**: Works on all device sizes
- **Dark/Light Mode**: Toggleable color scheme
- **Interactive Sections**:
  - About Me
  - Work Experience Timeline
  - Education
  - Skills Showcase
  - Project Gallery with filtering
  - Contact Form
- **Smooth Scrolling**: For navigation between sections
- **Mobile-Friendly Navigation**: Hamburger menu for small screens

## Technologies Used

- HTML5
- CSS3 (Flexbox, Grid)
- JavaScript (ES6+)
- Font Awesome Icons

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/chrispineochieng017-ship-it/Portfolio.git
   ```

2. Open the `index.html` file in your browser.

## Customization

To personalize this portfolio:

1. Update the image paths in `index.html` to use your own portrait and education photos
2. Update the personal information in the HTML file:
   - Name, email, location
   - Work experience details
   - Education history
   - Skills list
   - Project details and images
3. Update the CV file path in the download button link
4. Add your social media links

## Contact form setup

The contact form submits to the Formspree endpoint configured in `index.html`.

Confirm that the endpoint belongs to you and is configured to deliver to the intended inbox before deployment. To use a different form, replace the form's `action` URL with your own Formspree endpoint. Test it with a non-sensitive message after deployment.

If the endpoint is not configured, the form will report that the message could not be sent and provide the contact email as an alternative.

## Project Structure

```
portfolio/
├── index.html
├── docs/
│   └── CHRISPINE OCHIENG'S CV.pdf
├── styles/
│   └── style.css
├── scripts/
│   └── script.js
├── images/
│   ├── DSC_3372 (2).JPG
│   ├── Grad 2.jpeg
│   ├── Grad.jpeg
│   ├── Highschool.jpg
│   └── project-*.svg
└── README.md
```

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

- Design inspired by modern web portfolios
- Icons from Font Awesome

## Contact

For questions or feedback, please reach out to chrispineochieng017@gmail.com
