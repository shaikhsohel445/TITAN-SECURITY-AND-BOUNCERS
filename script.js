// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById("mobileMenuToggle")
const nav = document.getElementById("nav")

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    nav.classList.toggle("active")
    mobileMenuToggle.classList.toggle("active")
  })
}

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (nav && nav.classList.contains("active")) {
    if (!nav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
      nav.classList.remove("active")
      mobileMenuToggle.classList.remove("active")
    }
  }
})

// Header scroll effect
const header = document.getElementById("header")
let lastScroll = 0

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset

  if (currentScroll > 100) {
    header.classList.add("scrolled")
  } else {
    header.classList.remove("scrolled")
  }

  lastScroll = currentScroll
})

// Contact Form Handler
const contactForm = document.getElementById("contactForm")

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value
    const phone = document.getElementById("phone").value
    const email = document.getElementById("email").value
    const service = document.getElementById("service").value
    const message = document.getElementById("message").value

    // Create WhatsApp message
    let whatsappMessage = `Hi Titan Security, I need security services.\n\n`
    whatsappMessage += `Name: ${name}\n`
    whatsappMessage += `Phone: ${phone}\n`
    if (email) whatsappMessage += `Email: ${email}\n`
    if (service) whatsappMessage += `Service: ${service}\n`
    whatsappMessage += `Message: ${message}`

    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage)

    // Open WhatsApp
    window.open(`https://wa.me/919876543210?text=${encodedMessage}`, "_blank")
  })
}

// Save Contact Button
const saveContactBtn = document.getElementById("saveContactBtn")

if (saveContactBtn) {
  saveContactBtn.addEventListener("click", () => {
    // Create vCard data
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:TITAN SECURITY & BOUNCERS
ORG:Titan Security & Bouncers
TEL;TYPE=CELL:+919876543210
EMAIL:soheltest22@gmail.com
URL:https://titansecurity.in
ADR;TYPE=WORK:;;Mumbai;Maharashtra;;India
NOTE:Professional Security & Bouncer Services
END:VCARD`

    // Create blob and download
    const blob = new Blob([vCard], { type: "text/vcard" })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "titan-security-contact.vcf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)

    // Show feedback
    const originalText = saveContactBtn.innerHTML
    saveContactBtn.innerHTML = "✓ Contact Saved!"
    saveContactBtn.style.backgroundColor = "#10b981"

    setTimeout(() => {
      saveContactBtn.innerHTML = originalText
      saveContactBtn.style.backgroundColor = ""
    }, 2000)
  })
}

// Share Button
const shareBtn = document.getElementById("shareBtn")

if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: "TITAN SECURITY & BOUNCERS",
      text: "Professional Security & Bouncer Services - Trusted by Top Hotels, Events & Corporates Across India",
      url: window.location.href,
    }

    // Check if Web Share API is supported
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch (err) {
        console.log("Share cancelled or failed")
      }
    } else {
      // Fallback: Copy to clipboard
      const textToCopy = `${shareData.title}\n${shareData.text}\n${shareData.url}`

      if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          const originalText = shareBtn.innerHTML
          shareBtn.innerHTML = "✓ Link Copied!"
          shareBtn.style.backgroundColor = "#10b981"

          setTimeout(() => {
            shareBtn.innerHTML = originalText
            shareBtn.style.backgroundColor = ""
          }, 2000)
        })
      } else {
        alert("Sharing not supported on this browser")
      }
    }
  })
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href !== "#") {
      e.preventDefault()
      const target = document.querySelector(href)
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    }
  })
})

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".feature-card, .service-card, .review-card, .gallery-item")

  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
})
