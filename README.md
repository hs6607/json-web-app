# History Of The Internet In Singapore - Report

# Submission by: Hasan Sohail

# 1. Introduction

This report is to catalogue the development process for my website on the history of the internet
in Singapore. This site covers the main events from the year 2000 to 2020, that shaped
Singapore’s internet. It boasts dynamic and user-friendly elements for users on desktops and

## mobile devices alike.

# 2. Background Research

Research for the project included looking up some of the most important events from the past
20 years. I chose this timeline as it covers the rise of the modern internet in the country, all the
way to arguably, the most impactful event of our lifetime - The 2020 Covid Pandemic.
Research was done using online search tools and cross referenced with newspapers and official
government sites; IMDA, The Straits Times, EDB, GovTech, SNDGO, MAS.
Another aspect of the research was looking for an appealing layout for my website. For this I
browsed the internet looking for eye-catching designs and eventually settled for the layout seen
on [http://www.experiencemap.com.](http://www.experiencemap.com.) I took inspiration from this while designing my homepage, trying
my best to recreate the presentation and simplicity of the layout.

# 3. Planning and Prototyping

This stage of the project started off with making wireframes for my website - 3 for a desktop
layout and 3 for a mobile layout. They are provided in the wireframes folder in the main project
file, sorted by devices.
Later in the prototyping stage, I made several changes to the wireframes of some pages. These
are reflected by the **.new** suffix in the filename, and were made after feedback from
coursemates and friends. These new wireframes ended up providing a better user experience in
the end product.
Additionally, another page was added which contains resources and links for the data used in
the creation of the website.


# 4. Development

I started off the website design process in html and css, making each of the pages in their
entirety. I used a combination of placeholder images and text for this section as I focused on
cementing a good layout and design based on my wireframes.
For navigation I chose a simple nav bar at the top of the screen that links all 3 main pages. For
my last “resources” page, I chose to place that in the footer of all 3 main pages.
For my “home”, “singapore today” and “resource” pages I decided to keep it simple with all data
in the html layer. I used flexboxes, text-image overlays, amongst other techniques to achieve a
unique and eye-catching layout.
For my “timeline” page I used a SimpleTemplateEngine along with Node to dynamically populate
the page. Node was used to set up a local server that hosted my data.json file. I then used
javascript to take this data and format it using a template engine. From there the data was used
to populate the webpage. By itself, the html of the page only contains placeholders, which are
filled in by their corresponding data entries from the data.json file. This allows for data to be
updated easily and dynamically.
My javascript layer also contains a validation checker that ensures that all my data is in the
appropriate data types so it can be used in the webpage.
This page also uses jumplinks to create a dynamic timeline that allows users to jump to
whatever topic they want to read up on.
After all the pages were made, I used media queries in the css layer to change the layout of the
pages on smaller screens. Some design elements, namely the dynamic timeline, had to be
removed for ease of use and to avoid visual clutter.

# 5. Testing and Validations

I started off this segment by running html validations using
**https://validator.w3.org/nu/#textarea** on all my pages. I corrected all the errors the site
reported, this is evidenced by screenshots taken before and after provided in the validation
folder in the main project file.
Validation like this is incredibly important as it ensures that every website is inclusive to all users
regardless of their abilities. Good practice in coding is essential for accessibility tools such as
screen readers to work properly.


# 6. Reflection and Conclusion

Through the course of this project, I learned how to use APIs in website design. Not only that
but it also taught me how to use Node as a tool and how to use a template engine to clean up
raw data and integrate it into a website.
Furthermore, I created a dynamic web layout, suitable for screens of all sizes to maximize
usability.
The project offered a good amount of challenge but using good practices like organizing my
code and breaking up my development process into stages helped extensively and taught me
loads about web development. This enabled me to make an extensive and dynamic website
with a responsive and eye catching design.


