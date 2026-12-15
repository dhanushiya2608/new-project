
<!DOCTYPE html>
<html>
<head>
    <title>My Resume</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #e6eaf0;
            padding: 30px;
        }

        .resume {
            width: 700px;
            margin: auto;
            background-color: white;
            padding: 30px;
            border: 2px solid #243447;
        }

        .header {
            background-color: #243447;
            color: white;
            text-align: center;
            padding: 20px;
        }

        h2 {
            color: #243447;
            border-bottom: 2px solid #243447;
            padding-bottom: 5px;
        }

        p, li {
            line-height: 1.6;
        }

        button {
            display: block;
            margin: 20px auto;
            padding: 10px 20px;
            background-color: #243447;
            color: white;
            border: none;
            cursor: pointer;
        }

        @media print {
            body { background: white; padding: 0; }
            .resume { border: none; width: auto; }
            button { display: none; }
        }
    </style>
</head>

<body>

<div class="resume">

    <div class="header">
        <h1>DHANUSIYA</h1>
        <p>Student | Web Developer</p>
        <p>Email: dhanusiya@gmail.com</p>
        <p>Phone: 9876543210</p>
        <p>Address: Tamil Nadu, India</p>
    </div>

    <h2>Career Objective</h2>
    <p>
        To work in a challenging environment where
        I can improve my knowledge and skills and
        contribute to the growth of the organization.
    </p>

    <h2>Educational Qualification</h2>
    <ul>
        <li>Degree - College Name</li>
        <li>HSC - School Name</li>
        <li>SSLC - School Name</li>
    </ul>

    <h2>Technical Skills</h2>
    <ul>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>MS Office</li>
    </ul>

    <h2>Projects</h2>
    <p><b>Personal Portfolio Website</b></p>
    <p>
        Created a personal portfolio website
        using HTML and CSS.
    </p>

    <h2>Personal Details</h2>
    <ul>
        <li>Date of Birth: DD/MM/YYYY</li>
        <li>Languages: Tamil, English</li>
        <li>Hobbies: Reading, Music</li>
    </ul>

    <h2>Declaration</h2>
    <p>
        I hereby declare that the above information
        is true to the best of my knowledge.
    </p>

    <p>Place: Tamil Nadu</p>
    <p>Date: __________</p>
    <p>Signature: DHANUSIYA</p>

</div>

<button onclick="window.print()">Print Resume</button>

</body>
</html>
