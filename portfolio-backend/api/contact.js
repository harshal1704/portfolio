
const { Resend } = require("resend");

module.exports = async function handler(req, res) {

    // 1. CORS Configuration
    const allowedOrigins = [
        "https://harshal1704.github.io",
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ];

    const origin = req.headers.origin;

    if (allowedOrigins.includes(origin)) {
        res.setHeader("Access-Control-Allow-Origin", origin);
    }

    res.setHeader("Vary", "Origin");

    res.setHeader(
        "Access-Control-Allow-Methods",
        "POST, OPTIONS"
    );

    res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type"
    );

    // 2. Handle preflight request
    if (req.method === "OPTIONS") {
        return res.status(204).end();
    }

    // 3. Allow only POST requests
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    try {

        // 4. Extract form data and CAPTCHA token
        const {
            name,
            email,
            subject,
            message,
            token
        } = req.body || {};

        // 5. Validate form data
        if (
            [name, email, subject, message].some(
                value => typeof value !== "string" || !value.trim()
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            name.length > 100 ||
            email.length > 254 ||
            subject.length > 200 ||
            message.length > 5000
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid form data"
            });
        }

        // 6. Check CAPTCHA token
        if (
            typeof token !== "string" ||
            !token.trim() ||
            token.length > 2048
        ) {
            return res.status(400).json({
                success: false,
                message: "CAPTCHA verification required"
            });
        }

        // 7. Check environment variables
        if (
            !process.env.TURNSTILE_SECRET_KEY ||
            !process.env.RESEND_API_KEY
        ) {
            console.error("Missing environment variables");

            return res.status(500).json({
                success: false,
                message: "Server configuration error"
            });
        }

        // 8. Verify CAPTCHA with Cloudflare
        const verificationResponse = await fetch(
            "https://challenges.cloudflare.com/turnstile/v0/siteverify",
            {
                method: "POST",
                body: new URLSearchParams({
                    secret: process.env.TURNSTILE_SECRET_KEY,
                    response: token
                }),
                signal: AbortSignal.timeout(10000)
            }
        );

        const verification = await verificationResponse.json();

        const allowedHostnames = [
            "harshal1704.github.io",
            "localhost",
            "127.0.0.1"
        ];

        if (
            !verificationResponse.ok ||
            !verification.success ||
            !allowedHostnames.includes(verification.hostname)
        ) {

            console.error(
                "CAPTCHA verification failed:",
                verification["error-codes"]
            );

            return res.status(403).json({
                success: false,
                message: "CAPTCHA verification failed"
            });
        }

        // 9. Initialize Resend
        const resend = new Resend(
            process.env.RESEND_API_KEY
        );

        // 10. Send email after successful verification
        const { data, error } = await resend.emails.send({

            from: "Portfolio <onboarding@resend.dev>",

            to: ["harshalm612@gmail.com"],

            replyTo: email,

            subject: `Portfolio Inquiry: ${subject}`,

            text: `
New message from your portfolio

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
            `
        });

        // 11. Handle email errors
        if (error) {

            console.error(error);

            return res.status(500).json({
                success: false,
                message: "Email delivery failed"
            });
        }

        // 12. Return success response
        return res.status(200).json({
            success: true,
            message: "Message submitted successfully",
            id: data.id
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
};
