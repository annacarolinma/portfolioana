import {
  MdOutlineVisibilityOff,
  MdOutlineSentimentVeryDissatisfied,
  MdOutlineBlock,
} from "react-icons/md";


export const researchData = {
  intro: (
    <>
      The research was conducted in a qualitative and exploratory manner, based on the personal experiences of the team and informal conversations 
      with close friends who are beginning their adult lives. These individuals share similar realities, such as entering their first job, recently 
      achieving financial independence, and having little prior exposure to formal financial education.
      The goal was not to collect statistical data, but to identify behavioral patterns, recurring pain points, 
      and real needs experienced in everyday life.
    </>
  ),

  definition: (
    <>
      During the research, we identified several recurring patterns that reflect common behavioral and emotional challenges faced by young adults when managing their personal finances. These patterns reveal not only practical difficulties, but also psychological barriers that directly influence financial decision-making and long-term habits.

      Difficulty understanding where money goes by the end of the month
      Lack of clarity about how much can be spent without guilt
      Use of scattered notes or financial apps that are abandoned after a few weeks
      Feelings of frustration and anxiety when dealing with personal finances
      A desire for simple, practical, and non-judgmental guidance
      Interest in learning, but resistance to complex or overly technical financial content
    </>
  ),


  painPoints: [
    {
      title: " Lack of Financial Visibility",
      text: <>Users struggle to understand where their money goes each month, making it difficult to track expenses and maintain financial control.</>,
      icon: <MdOutlineVisibilityOff size={80} className="text-white/90" />,
    },
    {
      title: "Emotional Stress and Decision Anxiety",
      text: <>Financial decisions often cause guilt and anxiety, leading users to avoid planning or abandon financial tools.</>,
      icon: <MdOutlineSentimentVeryDissatisfied size={80} className="text-white/90" />,
    },
    {
      title: "Low Engagement with Complex Tools",
      text: <>Complex and technical financial solutions discourage learning and result in low long-term user engagement.</>,
      icon: <MdOutlineBlock size={80} className="text-white/90" />,
    },
  ],

} as const;
