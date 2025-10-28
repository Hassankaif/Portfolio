"use client"

import { useState } from "react"
import { BookOpen, Calendar, Award, ChevronRight, ChevronLeft, ExternalLink } from "lucide-react"
import { publications } from "../utils/database"

const PublicationCard = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  console.log("[v0] PublicationCard mounted with publications:", publications)
  console.log("[v0] Current index:", currentIndex)
  console.log("[v0] Current publication:", publications[currentIndex])

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === publications.length - 1 ? 0 : prev + 1))
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? publications.length - 1 : prev - 1))
  }

  const goToIndex = (index) => {
    setCurrentIndex(index)
  }

  if (!publications || publications.length === 0) {
    return (
      <section className="bg-gradient-to-br from-blue-200 via-white to-purple-300 pt-8 sm:pt-12 px-2 sm:px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-12 px-2 sm:px-0">
            <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-gray-700" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Research Publications</h2>
          </div>
          <div className="max-w-4xl mx-auto text-center py-12">
            <p className="text-gray-600">No publications available yet.</p>
          </div>
        </div>
      </section>
    )
  }

  const current = publications[currentIndex]

  const getPublisherColors = (publisher) => {
    if (!publisher) {
      return {
        bg: "bg-gray-200/80",
        border: "border-gray-300/50",
        text: "text-gray-600",
      }
    }

    const hash = publisher.split("").reduce((acc, char) => {
      return char.charCodeAt(0) + ((acc << 5) - acc)
    }, 0)

    const colorOptions = [
      { bg: "bg-blue-200/80", border: "border-blue-300/50", text: "text-blue-600" },
      { bg: "bg-purple-200/80", border: "border-purple-300/50", text: "text-purple-600" },
      { bg: "bg-indigo-200/80", border: "border-indigo-300/50", text: "text-indigo-600" },
      { bg: "bg-cyan-200/80", border: "border-cyan-300/50", text: "text-cyan-600" },
      { bg: "bg-teal-200/80", border: "border-teal-300/50", text: "text-teal-600" },
      { bg: "bg-emerald-200/80", border: "border-emerald-300/50", text: "text-emerald-600" },
      { bg: "bg-violet-200/80", border: "border-violet-300/50", text: "text-violet-600" },
    ]

    const colorIndex = Math.abs(hash) % colorOptions.length
    return colorOptions[colorIndex]
  }

  const colors = getPublisherColors(current?.Publisher)

  return (
    <section className="bg-gradient-to-bl from-pink-300 via-white to-slate-300 pt-8 sm:pt-12 px-2 sm:px-4">
      <div className="container mx-auto">
        <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-12 px-2 sm:px-0">
          <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-gray-700" />
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Research Publications</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="flex items-center justify-between bg-gray-50 border-b border-gray-100 p-3 sm:p-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">Published Papers</h3>
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={goToPrev}
                  className="p-1.5 sm:p-2 rounded-full hover:bg-gray-200"
                  aria-label="Previous publication"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                </button>
                <span className="text-xs sm:text-sm text-gray-600 font-medium">
                  {currentIndex + 1} / {publications.length}
                </span>
                <button
                  onClick={goToNext}
                  className="p-1.5 sm:p-2 rounded-full hover:bg-gray-200"
                  aria-label="Next publication"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700" />
                </button>
              </div>
            </div>

            <div className="p-3 sm:p-6">
              <div className="backdrop-blur-md bg-white/70 rounded-lg border border-white/50 shadow-md p-3 sm:p-5">
                <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
                  {/* Publisher Logo Section */}
                  <div className="flex flex-row md:flex-col items-center md:items-start">
                    {current?.image && (
                      <img
                        src={current.image || "/placeholder.svg"}
                        alt={`${current.Publisher} logo`}
                        className="w-10 h-10 sm:w-14 sm:h-14 object-contain rounded shadow-sm"
                      />
                    )}
                    <div className="w-full h-px md:w-px md:h-full bg-gray-200 mx-3 my-auto md:mx-auto md:my-3 block"></div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1">
                    <div className="mb-2">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-800">{current?.paper_name}</h3>
                      <div className="flex items-center mt-1 gap-2 sm:gap-3">
                        <span className={`inline-flex items-center text-sm sm:text-base font-medium ${colors.text}`}>
                          {current?.Publisher}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-gray-700 mb-4 leading-relaxed">{current?.Description}</p>

                    {/* Conference Details */}
                    <div className="bg-gray-50/70 rounded-lg p-2 sm:p-3 border border-gray-100 mb-4">
                      <p className="text-xs text-gray-500 mb-1">Conference</p>
                      <p className="text-xs sm:text-sm font-medium text-gray-800">{current?.Conference}</p>
                      <p className="text-xs text-gray-600 mt-1">{current?.Conference_Location}</p>
                    </div>

                    {current?.certificate && (
                      <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start">
                        {/* Left Column: Details */}
                        <div>
                          {/* Keywords */}
                          <div className="mb-4">
                            <div className="text-lg sm:text-xl font-semibold text-black mb-2">Keywords</div>
                            <div className="flex flex-wrap gap-1.5 sm:gap-2">
                              {current?.Keywords?.map((keyword, index) => (
                                <span
                                  key={index}
                                  className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-xs font-medium ${colors.text} bg-opacity-10 ${colors.bg} border ${colors.border}`}
                                >
                                  {keyword}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Dates */}
                          <div className="flex flex-col gap-3 sm:gap-4">
                            <div className="bg-gray-50/70 rounded-lg p-2 sm:p-3 border border-gray-100">
                              <span className="text-xs text-gray-500 mb-0.5 sm:mb-1 block">Conference Date</span>
                              <div className="flex items-center text-xs sm:text-sm font-medium text-gray-800">
                                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 text-gray-500" />
                                {current?.Date_of_Conference}
                              </div>
                            </div>

                            <div className="bg-gray-50/70 rounded-lg p-2 sm:p-3 border border-gray-100">
                              <span className="text-xs text-gray-500 mb-0.5 sm:mb-1 block">Published</span>
                              <div className="flex items-center text-xs sm:text-sm font-medium text-gray-800">
                                <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-1 text-gray-500" />
                                {current?.Date_Added_to_IEEE_Xplore}
                              </div>
                            </div>
                          </div>

                          {/* DOI and Link */}
                          <div className="mt-4 flex flex-col gap-2">
                            <a
                              href={current?.Link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium bg-blue-100/70 text-blue-700 hover:bg-blue-200/70 border border-blue-200/50 transition-colors"
                            >
                              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                              View Paper
                            </a>
                            <div className="text-xs text-gray-600 break-all">
                              <span className="font-semibold">DOI:</span> {current?.DOI}
                            </div>
                          </div>

                          {/* Published Badge */}
                          <div className="mt-4">
                            <span className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium bg-green-100/70 backdrop-blur-sm text-green-800 border border-green-200/50 shadow-sm">
                              <Award className="w-3 h-3 sm:w-4 sm:h-4" />
                              Published
                            </span>
                          </div>
                        </div>

                        {/* Right Column: Certificate Image */}
                        <div className="flex justify-center md:justify-end mt-4 md:mt-0">
                          <img
                            src={current?.certificate || "/placeholder.svg"}
                            alt="Publication Certificate"
                            className="rounded-lg border border-gray-200 shadow-md w-full max-w-[250px] md:max-w-sm object-contain"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Dots - Using publication.id for unique identification */}
          <div className="flex justify-center gap-2 mt-6">
            {publications.map((pub, index) => (
              <button
                key={pub.id}
                onClick={() => goToIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-gray-800 w-6" : "bg-gray-400 hover:bg-gray-600"
                }`}
                aria-label={`Go to publication ${pub.id}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PublicationCard
