export const ideationGoals = {
  goals: [
    {
      title: "Business goals",
      content: (
        <ul className="list-disc pl-4 space-y-2">
          <li>Foster a sense of progress and achievement.</li>
          <li>Support self-regulation and independence.</li>
          <li>Help parents and educators monitor progress.</li>
          <li>Position the app as a trusted digital companion.</li>
        </ul>
      ),
    },
    {
      title: "User goals",
      content: (
        <ul className="list-disc pl-4 space-y-2">
          <li>Complete daily tasks efficiently.</li>
          <li>Stay focused and organized.</li>
          <li>Feel motivated and rewarded.</li>
          <li>Have fun managing routines.</li>
        </ul>
      ),
    },
    {
        title: "Design goals",
        content: (
            <>
                <p className="text-justify">
                    A mobile application designed to help children with ADHD stay focused 
                    and motivated through  <span className="text-[#D211EC] font-bold">
                    gamified task management, progress tracking, and interactive feedback
                    </span>. A companion character guides and encourages children, 
                    making task completion more engaging and rewarding.
                </p>

               
            </>
        ),

    },
  ],
} as const;
