// Arogya Sutra – Complete Yoga Asana Data
// 52 Asanas sourced from structured yoga guide

const yogaAsanas = [
  // ─── PART 1: Centering & Warm-ups ───────────────────────────────────────────
  {
    id: 1,
    name: "Sukhasana",
    english: "Easy Pose",
    category: "Meditation / Centering",
    difficulty: "Beginner",
    duration: 90,
    part: "Centering & Warm-ups",
    steps: [
      "Sit cross-legged comfortably on the floor",
      "Keep your spine straight and shoulders relaxed",
      "Rest hands on knees (palms up or down)",
      "Close your eyes and focus on breathing"
    ],
    breathing: [
      "Inhale deeply through the nose",
      "Exhale slowly and relax your body"
    ],
    avoid: [
      "Slouching or bending the spine",
      "Sitting with tension in shoulders"
    ],
    benefits: [
      "Calms the mind",
      "Improves posture",
      "Prepares body for practice"
    ]
  },
  {
    id: 2,
    name: "Balasana",
    english: "Child's Pose",
    category: "Rest / Stretch",
    difficulty: "Beginner",
    duration: 60,
    part: "Centering & Warm-ups",
    steps: [
      "Kneel on the mat and sit back on your heels",
      "Bend forward, bringing your forehead to the mat",
      "Stretch arms forward or keep them beside your body",
      "Relax completely"
    ],
    breathing: [
      "Slow, deep breaths",
      "Feel your back expand with each inhale"
    ],
    avoid: [
      "Forcing hips down if uncomfortable",
      "Straining neck"
    ],
    benefits: [
      "Relieves back tension",
      "Calms nervous system",
      "Gently stretches hips and thighs"
    ]
  },
  {
    id: 3,
    name: "Marjaryasana",
    english: "Cat Pose",
    category: "Warm-up / Spine Mobility",
    difficulty: "Beginner",
    duration: 45,
    part: "Centering & Warm-ups",
    steps: [
      "Start in tabletop position (hands under shoulders, knees under hips)",
      "Exhale and round your spine upward",
      "Tuck your chin toward your chest",
      "Pull your belly inward"
    ],
    breathing: [
      "Exhale deeply while rounding"
    ],
    avoid: [
      "Locking elbows",
      "Moving too fast"
    ],
    benefits: [
      "Improves spinal flexibility",
      "Relieves tension in back and neck"
    ]
  },
  {
    id: 4,
    name: "Bitilasana",
    english: "Cow Pose",
    category: "Warm-up / Spine Mobility",
    difficulty: "Beginner",
    duration: 45,
    part: "Centering & Warm-ups",
    steps: [
      "Stay in tabletop position",
      "Inhale and drop your belly downward",
      "Lift your chest and head upward",
      "Keep shoulders relaxed"
    ],
    breathing: [
      "Inhale deeply while opening the chest"
    ],
    avoid: [
      "Overarching lower back",
      "Dropping head too far back"
    ],
    benefits: [
      "Opens chest and lungs",
      "Improves posture",
      "Energizes the body"
    ]
  },
  {
    id: 5,
    name: "Adho Mukha Svanasana",
    english: "Downward Dog",
    category: "Full Body Stretch",
    difficulty: "Beginner",
    duration: 60,
    part: "Centering & Warm-ups",
    steps: [
      "From tabletop, lift your hips upward",
      "Straighten your legs as much as comfortable",
      "Form an inverted 'V' shape",
      "Press your heels toward the floor",
      "Keep head relaxed between arms"
    ],
    breathing: [
      "Slow, steady breaths",
      "Lengthen spine with each inhale"
    ],
    avoid: [
      "Rounding the back",
      "Locking knees aggressively",
      "Putting too much weight on wrists"
    ],
    benefits: [
      "Stretches entire body",
      "Strengthens arms and legs",
      "Improves blood circulation"
    ]
  },
  // ─── PART 2: Standing Poses ──────────────────────────────────────────────────
  {
    id: 6,
    name: "Tadasana",
    english: "Mountain Pose",
    category: "Standing / Foundation",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Stand upright with feet together or slightly apart",
      "Distribute weight evenly on both feet",
      "Engage thighs and keep spine straight",
      "Let arms rest by your sides",
      "Keep gaze forward"
    ],
    breathing: [
      "Slow, steady breaths",
      "Feel the body grounded"
    ],
    avoid: [
      "Locking knees",
      "Slouching shoulders"
    ],
    benefits: [
      "Improves posture",
      "Builds body awareness",
      "Prepares for standing poses"
    ]
  },
  {
    id: 7,
    name: "Urdhva Hastasana",
    english: "Upward Salute",
    category: "Standing / Stretch",
    difficulty: "Beginner",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Start in Tadasana",
      "Inhale and raise arms overhead",
      "Keep palms facing each other or touching",
      "Slightly lift chest upward"
    ],
    breathing: [
      "Inhale while lifting arms",
      "Exhale, relax shoulders"
    ],
    avoid: [
      "Overarching lower back",
      "Tensing shoulders"
    ],
    benefits: [
      "Stretches upper body",
      "Improves breathing capacity"
    ]
  },
  {
    id: 8,
    name: "Uttanasana",
    english: "Standing Forward Bend",
    category: "Standing / Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "From standing, hinge at hips",
      "Fold forward keeping spine long",
      "Place hands on floor, ankles, or shins",
      "Relax head and neck"
    ],
    breathing: [
      "Exhale as you fold",
      "Deep breaths while holding"
    ],
    avoid: [
      "Rounding aggressively",
      "Locking knees"
    ],
    benefits: [
      "Stretches hamstrings",
      "Calms mind",
      "Improves circulation"
    ]
  },
  {
    id: 9,
    name: "Ardha Uttanasana",
    english: "Half Forward Bend",
    category: "Standing / Alignment",
    difficulty: "Beginner",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "From Uttanasana, lift torso halfway",
      "Place hands on shins or thighs",
      "Keep back flat and neck aligned",
      "Look slightly forward"
    ],
    breathing: [
      "Inhale to lift halfway"
    ],
    avoid: [
      "Rounding back",
      "Straining neck"
    ],
    benefits: [
      "Improves posture",
      "Strengthens back"
    ]
  },
  {
    id: 10,
    name: "Vrikshasana",
    english: "Tree Pose",
    category: "Balance",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Stand on one leg",
      "Place other foot on inner thigh or calf",
      "Bring palms together at chest",
      "Focus on a fixed point"
    ],
    breathing: [
      "Slow and steady"
    ],
    avoid: [
      "Placing foot on knee",
      "Losing focus"
    ],
    benefits: [
      "Improves balance",
      "Builds concentration"
    ]
  },
  {
    id: 11,
    name: "Utkatasana",
    english: "Chair Pose",
    category: "Strength / Standing",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Stand in Tadasana",
      "Bend your knees as if sitting on a chair",
      "Raise arms overhead, palms facing inward",
      "Keep chest lifted and spine straight",
      "Hold position"
    ],
    breathing: [
      "Inhale while raising arms",
      "Breathe steadily while holding"
    ],
    avoid: [
      "Letting knees go beyond toes",
      "Rounding the back",
      "Lifting heels"
    ],
    benefits: [
      "Strengthens thighs and core",
      "Improves balance",
      "Builds endurance"
    ]
  },
  {
    id: 12,
    name: "Virabhadrasana I",
    english: "Warrior I",
    category: "Strength / Standing",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Step one foot back",
      "Bend front knee at 90°",
      "Keep back leg straight",
      "Raise arms overhead",
      "Square hips forward"
    ],
    breathing: [
      "Inhale to lift arms",
      "Exhale to stabilize"
    ],
    avoid: [
      "Front knee crossing toes",
      "Uneven hips",
      "Leaning forward"
    ],
    benefits: [
      "Strengthens legs",
      "Improves stability",
      "Opens chest and hips"
    ]
  },
  {
    id: 13,
    name: "Virabhadrasana II",
    english: "Warrior II",
    category: "Strength / Balance",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Take a wide stance",
      "Bend front knee",
      "Extend arms parallel to floor",
      "Turn head toward front hand",
      "Keep torso upright"
    ],
    breathing: [
      "Deep, steady breaths"
    ],
    avoid: [
      "Leaning forward",
      "Dropping arms",
      "Knee collapsing inward"
    ],
    benefits: [
      "Builds stamina",
      "Strengthens legs and shoulders",
      "Improves focus"
    ]
  },
  {
    id: 14,
    name: "Virabhadrasana III",
    english: "Warrior III",
    category: "Balance",
    difficulty: "Intermediate",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Start from Warrior I",
      "Shift weight onto front leg",
      "Lift back leg behind",
      "Bring torso parallel to floor",
      "Extend arms forward or back"
    ],
    breathing: [
      "Maintain steady breathing"
    ],
    avoid: [
      "Dropping hips",
      "Rounding back"
    ],
    benefits: [
      "Strengthens legs and core",
      "Improves balance and focus",
      "Tones entire body"
    ]
  },
  {
    id: 15,
    name: "Trikonasana",
    english: "Triangle Pose",
    category: "Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Stand with legs wide apart",
      "Extend arms sideways",
      "Bend toward one side",
      "Place lower hand on shin or floor",
      "Raise top arm upward"
    ],
    breathing: [
      "Inhale to lengthen",
      "Exhale into stretch"
    ],
    avoid: [
      "Collapsing chest",
      "Locking knees",
      "Leaning forward"
    ],
    benefits: [
      "Stretches sides and legs",
      "Improves flexibility",
      "Aids digestion"
    ]
  },
  {
    id: 16,
    name: "Parivrtta Trikonasana",
    english: "Revolved Triangle",
    category: "Twist / Balance",
    difficulty: "Intermediate",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Start in wide stance",
      "Rotate torso toward front leg",
      "Place opposite hand on foot or shin",
      "Extend other arm upward",
      "Keep spine long"
    ],
    breathing: [
      "Inhale to lengthen",
      "Exhale to twist"
    ],
    avoid: [
      "Rounding spine",
      "Forcing twist",
      "Losing balance"
    ],
    benefits: [
      "Improves digestion",
      "Strengthens core",
      "Enhances balance"
    ]
  },
  {
    id: 17,
    name: "Utthita Parsvakonasana",
    english: "Extended Side Angle",
    category: "Strength / Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Bend front knee in wide stance",
      "Place elbow on thigh or hand on floor",
      "Extend top arm over head",
      "Keep body in one line"
    ],
    breathing: [
      "Deep and steady"
    ],
    avoid: [
      "Collapsing torso",
      "Straining neck"
    ],
    benefits: [
      "Strengthens legs",
      "Stretches side body",
      "Improves endurance"
    ]
  },
  {
    id: 18,
    name: "Parivrtta Parsvakonasana",
    english: "Revolved Side Angle",
    category: "Twist / Strength",
    difficulty: "Intermediate",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Start in lunge position",
      "Bring opposite elbow across knee",
      "Twist torso",
      "Join palms together",
      "Keep spine long"
    ],
    breathing: [
      "Exhale into twist"
    ],
    avoid: [
      "Collapsing chest",
      "Forcing twist"
    ],
    benefits: [
      "Strengthens core",
      "Improves digestion",
      "Enhances flexibility"
    ]
  },
  {
    id: 19,
    name: "Ardha Chandrasana",
    english: "Half Moon Pose",
    category: "Balance",
    difficulty: "Intermediate",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Shift weight onto one leg",
      "Place hand on floor or block",
      "Lift opposite leg",
      "Open chest sideways",
      "Raise top arm"
    ],
    breathing: [
      "Slow and steady"
    ],
    avoid: [
      "Locking standing knee",
      "Dropping hips"
    ],
    benefits: [
      "Improves balance",
      "Strengthens legs",
      "Enhances coordination"
    ]
  },
  {
    id: 20,
    name: "Garudasana",
    english: "Eagle Pose",
    category: "Balance",
    difficulty: "Intermediate",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Bend knees slightly",
      "Wrap one leg over the other",
      "Wrap arms together",
      "Lift elbows to shoulder height",
      "Hold balance"
    ],
    breathing: [
      "Calm and controlled"
    ],
    avoid: [
      "Leaning forward",
      "Losing alignment"
    ],
    benefits: [
      "Improves focus",
      "Strengthens joints",
      "Enhances balance"
    ]
  },
  {
    id: 21,
    name: "Prasarita Padottanasana",
    english: "Wide-Leg Forward Bend",
    category: "Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Stand with legs wide apart",
      "Hinge forward from hips",
      "Place hands on floor",
      "Lower head gently"
    ],
    breathing: [
      "Deep breaths"
    ],
    avoid: [
      "Rounding back",
      "Forcing stretch"
    ],
    benefits: [
      "Stretches inner thighs",
      "Relieves tension"
    ]
  },
  {
    id: 22,
    name: "Konasana",
    english: "Angle Pose",
    category: "Stretch",
    difficulty: "Beginner",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Stand upright",
      "Raise one arm overhead",
      "Bend sideways",
      "Keep body aligned"
    ],
    breathing: [
      "Inhale up",
      "Exhale bend"
    ],
    avoid: [
      "Twisting body",
      "Leaning forward"
    ],
    benefits: [
      "Improves flexibility",
      "Strengthens sides"
    ]
  },
  {
    id: 23,
    name: "Katichakrasana",
    english: "Standing Spinal Twist",
    category: "Mobility",
    difficulty: "Beginner",
    duration: 45,
    part: "Standing Poses",
    steps: [
      "Stand with feet apart",
      "Twist torso side to side",
      "Let arms swing naturally"
    ],
    breathing: [
      "Natural breathing"
    ],
    avoid: [
      "Jerky movements"
    ],
    benefits: [
      "Relieves stiffness",
      "Improves spinal mobility"
    ]
  },
  {
    id: 24,
    name: "Ardha Chakrasana",
    english: "Half Wheel Pose",
    category: "Backbend",
    difficulty: "Beginner",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Place hands on lower back",
      "Support spine",
      "Bend backward gently",
      "Keep balance"
    ],
    breathing: [
      "Inhale before bending"
    ],
    avoid: [
      "Overbending",
      "Straining neck"
    ],
    benefits: [
      "Improves spine flexibility",
      "Opens chest"
    ]
  },
  {
    id: 25,
    name: "Paschim Namaskarasana",
    english: "Reverse Prayer Pose",
    category: "Stretch / Shoulder",
    difficulty: "Intermediate",
    duration: 30,
    part: "Standing Poses",
    steps: [
      "Bring hands behind back",
      "Join palms together",
      "Keep spine straight",
      "Lift chest slightly"
    ],
    breathing: [
      "Slow, steady breaths"
    ],
    avoid: [
      "Forcing hands together",
      "Slouching"
    ],
    benefits: [
      "Opens shoulders",
      "Improves posture",
      "Enhances flexibility"
    ]
  },
  // ─── PART 4: Seated Poses ────────────────────────────────────────────────────
  {
    id: 26,
    name: "Dandasana",
    english: "Staff Pose",
    category: "Seated / Foundation",
    difficulty: "Beginner",
    duration: 45,
    part: "Seated Poses",
    steps: [
      "Sit with legs extended straight in front",
      "Keep feet flexed and toes pointing upward",
      "Place hands beside hips on the floor",
      "Lengthen spine and lift chest",
      "Gaze forward"
    ],
    breathing: [
      "Slow, steady breaths",
      "Inhale to lengthen the spine"
    ],
    avoid: [
      "Slouching",
      "Locking knees too hard"
    ],
    benefits: [
      "Improves posture",
      "Strengthens back and legs",
      "Prepares for seated poses"
    ]
  },
  {
    id: 27,
    name: "Paschimottanasana",
    english: "Seated Forward Bend",
    category: "Forward Bend / Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Seated Poses",
    steps: [
      "Start in Dandasana",
      "Inhale, raise arms overhead",
      "Exhale, hinge forward from hips",
      "Reach toward feet or ankles",
      "Relax head and neck"
    ],
    breathing: [
      "Exhale into the fold",
      "Deep breaths while holding"
    ],
    avoid: [
      "Rounding back excessively",
      "Forcing the stretch"
    ],
    benefits: [
      "Stretches spine and hamstrings",
      "Calms the mind",
      "Improves digestion"
    ]
  },
  {
    id: 28,
    name: "Baddha Konasana",
    english: "Butterfly Pose",
    category: "Hip Opener",
    difficulty: "Beginner",
    duration: 50,
    part: "Seated Poses",
    steps: [
      "Sit and bring soles of feet together",
      "Let knees drop outward",
      "Hold feet with hands",
      "Sit upright with straight spine"
    ],
    breathing: [
      "Slow and relaxed"
    ],
    avoid: [
      "Forcing knees down",
      "Slouching"
    ],
    benefits: [
      "Opens hips",
      "Improves flexibility",
      "Relieves tension"
    ]
  },
  {
    id: 29,
    name: "Upavistha Konasana",
    english: "Wide-Angle Seated Bend",
    category: "Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Seated Poses",
    steps: [
      "Sit with legs wide apart",
      "Keep spine straight",
      "Walk hands forward",
      "Fold gently"
    ],
    breathing: [
      "Exhale as you fold"
    ],
    avoid: [
      "Rounding back",
      "Overstretching"
    ],
    benefits: [
      "Stretches inner thighs",
      "Improves flexibility"
    ]
  },
  {
    id: 30,
    name: "Janu Sirsasana",
    english: "Head-to-Knee Pose",
    category: "Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Seated Poses",
    steps: [
      "Extend one leg forward",
      "Place other foot on inner thigh",
      "Inhale, lengthen spine",
      "Exhale, fold forward"
    ],
    breathing: [
      "Deep, controlled breathing"
    ],
    avoid: [
      "Twisting torso",
      "Forcing stretch"
    ],
    benefits: [
      "Stretches hamstrings",
      "Improves digestion",
      "Relaxes mind"
    ]
  },
  {
    id: 31,
    name: "Ardha Matsyendrasana",
    english: "Half Lord of the Fishes",
    category: "Twist",
    difficulty: "Beginner",
    duration: 40,
    part: "Seated Poses",
    steps: [
      "Sit with legs extended",
      "Bend one knee over the other leg",
      "Twist torso toward bent knee",
      "Place opposite elbow outside knee",
      "Look over shoulder"
    ],
    breathing: [
      "Inhale to lengthen",
      "Exhale to twist"
    ],
    avoid: [
      "Forcing twist",
      "Slouching"
    ],
    benefits: [
      "Improves digestion",
      "Increases spinal flexibility"
    ]
  },
  {
    id: 32,
    name: "Gomukhasana",
    english: "Cow Face Pose",
    category: "Stretch / Shoulder",
    difficulty: "Intermediate",
    duration: 40,
    part: "Seated Poses",
    steps: [
      "Sit and stack knees one over the other",
      "Bring one arm overhead",
      "Bring other arm behind back",
      "Try to clasp hands"
    ],
    breathing: [
      "Calm and steady"
    ],
    avoid: [
      "Forcing arms",
      "Slouching"
    ],
    benefits: [
      "Opens shoulders",
      "Stretches hips",
      "Improves posture"
    ]
  },
  {
    id: 33,
    name: "Virasana",
    english: "Hero Pose",
    category: "Seated / Rest",
    difficulty: "Beginner",
    duration: 45,
    part: "Seated Poses",
    steps: [
      "Kneel on the floor",
      "Separate feet slightly",
      "Sit between heels",
      "Keep spine upright"
    ],
    breathing: [
      "Slow and relaxed"
    ],
    avoid: [
      "Sitting if knee pain",
      "Slouching"
    ],
    benefits: [
      "Improves posture",
      "Stretches thighs",
      "Aids digestion"
    ]
  },
  {
    id: 34,
    name: "Navasana",
    english: "Boat Pose",
    category: "Core Strength",
    difficulty: "Intermediate",
    duration: 30,
    part: "Seated Poses",
    steps: [
      "Sit on floor",
      "Lift legs upward",
      "Lean back slightly",
      "Extend arms forward",
      "Balance on sit bones"
    ],
    breathing: [
      "Controlled breathing"
    ],
    avoid: [
      "Rounding back",
      "Holding breath"
    ],
    benefits: [
      "Strengthens core",
      "Improves balance"
    ]
  },
  {
    id: 35,
    name: "Chakki Chalanasana",
    english: "Churning the Mill",
    category: "Mobility / Warm-up",
    difficulty: "Beginner",
    duration: 45,
    part: "Seated Poses",
    steps: [
      "Sit with legs wide apart",
      "Interlock fingers",
      "Stretch arms forward",
      "Move arms in circular motion",
      "Rotate both directions"
    ],
    breathing: [
      "Inhale forward",
      "Exhale backward"
    ],
    avoid: [
      "Fast jerky movement"
    ],
    benefits: [
      "Improves flexibility",
      "Activates abdominal muscles",
      "Enhances digestion"
    ]
  },
  // ─── PART 3: Core Strengthening & Standing Balance ───────────────────────────
  {
    id: 36,
    name: "Phalakasana",
    english: "Plank Pose",
    category: "Core Strength",
    difficulty: "Beginner",
    duration: 30,
    part: "Core & Balance",
    steps: [
      "Start in tabletop position",
      "Step both feet back",
      "Align shoulders over wrists",
      "Keep body in a straight line (head to heels)",
      "Engage core and thighs"
    ],
    breathing: [
      "Steady, controlled breathing",
      "Avoid holding breath"
    ],
    avoid: [
      "Dropping hips",
      "Lifting hips too high",
      "Locking elbows"
    ],
    benefits: [
      "Strengthens core and arms",
      "Improves stability",
      "Builds endurance"
    ]
  },
  {
    id: 37,
    name: "Vasisthasana",
    english: "Side Plank",
    category: "Core / Balance",
    difficulty: "Intermediate",
    duration: 25,
    part: "Core & Balance",
    steps: [
      "Start in plank position",
      "Shift weight onto one hand",
      "Rotate body to one side",
      "Stack feet or stagger for support",
      "Raise top arm upward",
      "Keep body aligned"
    ],
    breathing: [
      "Slow and steady"
    ],
    avoid: [
      "Dropping hips",
      "Straining wrist",
      "Losing alignment"
    ],
    benefits: [
      "Strengthens core and shoulders",
      "Improves balance",
      "Enhances coordination"
    ]
  },
  {
    id: 38,
    name: "Dandayamana Dhanurasana",
    english: "Standing Bow Pose",
    category: "Balance / Backbend",
    difficulty: "Intermediate",
    duration: 25,
    part: "Core & Balance",
    steps: [
      "Stand upright",
      "Shift weight onto one leg",
      "Hold opposite ankle behind",
      "Extend other arm forward",
      "Lift leg backward and upward",
      "Lean slightly forward"
    ],
    breathing: [
      "Maintain steady breathing"
    ],
    avoid: [
      "Forcing leg too high",
      "Losing balance suddenly",
      "Collapsing chest"
    ],
    benefits: [
      "Improves flexibility",
      "Strengthens legs and back",
      "Enhances balance"
    ]
  },
  {
    id: 39,
    name: "Svarga Dvijasana",
    english: "Bird of Paradise",
    category: "Advanced Balance",
    difficulty: "Advanced",
    duration: 20,
    part: "Core & Balance",
    steps: [
      "Start in a bound side angle position",
      "Shift weight onto one leg",
      "Lift the bound leg upward",
      "Slowly extend the lifted leg",
      "Keep chest open and upright"
    ],
    breathing: [
      "Slow, controlled breaths"
    ],
    avoid: [
      "Rushing into the pose",
      "Forcing leg extension",
      "Losing stability"
    ],
    benefits: [
      "Improves flexibility and balance",
      "Strengthens legs and core",
      "Builds focus"
    ]
  },
  {
    id: 40,
    name: "Padangusthasana",
    english: "Big Toe Pose",
    category: "Standing / Stretch",
    difficulty: "Beginner",
    duration: 45,
    part: "Core & Balance",
    steps: [
      "Stand with feet hip-width apart",
      "Fold forward from hips",
      "Hook index and middle fingers around big toes",
      "Inhale, lengthen spine",
      "Exhale, deepen fold"
    ],
    breathing: [
      "Inhale to lengthen",
      "Exhale to stretch deeper"
    ],
    avoid: [
      "Pulling too hard on toes",
      "Locking knees aggressively"
    ],
    benefits: [
      "Stretches hamstrings",
      "Improves flexibility",
      "Calms the mind"
    ]
  },
  // ─── PART 5: Prone & Backbends ───────────────────────────────────────────────
  {
    id: 41,
    name: "Bhujangasana",
    english: "Cobra Pose",
    category: "Backbend / Prone",
    difficulty: "Beginner",
    duration: 30,
    part: "Prone & Backbends",
    steps: [
      "Lie on your stomach with legs extended",
      "Place palms under shoulders",
      "Keep elbows close to the body",
      "Inhale and lift chest upward",
      "Keep lower body grounded"
    ],
    breathing: [
      "Inhale while lifting",
      "Breathe steadily in the pose"
    ],
    avoid: [
      "Locking elbows",
      "Overarching lower back",
      "Lifting shoulders toward ears"
    ],
    benefits: [
      "Strengthens spine",
      "Opens chest and lungs",
      "Improves posture"
    ]
  },
  {
    id: 42,
    name: "Salabhasana",
    english: "Locust Pose",
    category: "Back Strength",
    difficulty: "Beginner",
    duration: 25,
    part: "Prone & Backbends",
    steps: [
      "Lie on stomach, arms alongside body",
      "Inhale and lift chest, arms, and legs",
      "Keep neck neutral",
      "Hold position with control"
    ],
    breathing: [
      "Steady breathing"
    ],
    avoid: [
      "Straining neck",
      "Jerky lifting",
      "Overarching"
    ],
    benefits: [
      "Strengthens back muscles",
      "Improves posture",
      "Tones legs"
    ]
  },
  {
    id: 43,
    name: "Dhanurasana",
    english: "Bow Pose",
    category: "Backbend",
    difficulty: "Intermediate",
    duration: 25,
    part: "Prone & Backbends",
    steps: [
      "Lie on stomach",
      "Bend knees and hold ankles",
      "Inhale and lift chest and thighs",
      "Pull legs upward to form a bow shape",
      "Keep gaze forward"
    ],
    breathing: [
      "Maintain steady breathing"
    ],
    avoid: [
      "Forcing stretch",
      "Straining lower back",
      "Holding breath"
    ],
    benefits: [
      "Improves flexibility",
      "Strengthens back and legs",
      "Stimulates digestion"
    ]
  },
  {
    id: 44,
    name: "Urdhva Mukha Svanasana",
    english: "Upward Dog",
    category: "Backbend / Strength",
    difficulty: "Intermediate",
    duration: 25,
    part: "Prone & Backbends",
    steps: [
      "Lie on stomach",
      "Place hands under shoulders",
      "Press into palms and lift chest",
      "Lift thighs off the mat",
      "Keep arms straight and chest open"
    ],
    breathing: [
      "Inhale while lifting",
      "Slow breathing"
    ],
    avoid: [
      "Dropping hips",
      "Locking shoulders",
      "Compressing lower back"
    ],
    benefits: [
      "Strengthens arms and spine",
      "Opens chest",
      "Improves posture"
    ]
  },
  {
    id: 45,
    name: "Ustrasana",
    english: "Camel Pose",
    category: "Deep Backbend",
    difficulty: "Intermediate",
    duration: 25,
    part: "Prone & Backbends",
    steps: [
      "Kneel with thighs upright",
      "Place hands on lower back or heels",
      "Inhale and lift chest upward",
      "Gently bend backward",
      "Keep hips aligned over knees"
    ],
    breathing: [
      "Inhale to lift chest",
      "Slow breathing"
    ],
    avoid: [
      "Dropping head too far",
      "Pushing hips back",
      "Forcing backbend"
    ],
    benefits: [
      "Opens chest and shoulders",
      "Improves flexibility",
      "Boosts energy"
    ]
  },
  {
    id: 46,
    name: "Chakrasana",
    english: "Wheel Pose",
    category: "Advanced Backbend",
    difficulty: "Advanced",
    duration: 20,
    part: "Prone & Backbends",
    steps: [
      "Lie on your back",
      "Bend knees and place feet near hips",
      "Place hands beside ears",
      "Press into hands and feet",
      "Lift body into an arch"
    ],
    breathing: [
      "Steady breathing"
    ],
    avoid: [
      "Attempting without warm-up",
      "Straining wrists or back",
      "Rushing into pose"
    ],
    benefits: [
      "Strengthens entire body",
      "Improves flexibility",
      "Energizes the nervous system"
    ]
  },
  // ─── PART 6: Inversions & Final Relaxation ───────────────────────────────────
  {
    id: 47,
    name: "Sarvangasana",
    english: "Shoulder Stand",
    category: "Inversion",
    difficulty: "Intermediate",
    duration: 45,
    part: "Inversions & Relaxation",
    steps: [
      "Lie on your back",
      "Lift legs upward",
      "Raise hips off the floor",
      "Support lower back with hands",
      "Keep body straight and vertical"
    ],
    breathing: [
      "Slow, controlled breathing"
    ],
    avoid: [
      "Turning head while in pose",
      "Straining neck",
      "Practicing without support if beginner"
    ],
    benefits: [
      "Improves blood circulation",
      "Calms the mind",
      "Strengthens shoulders"
    ]
  },
  {
    id: 48,
    name: "Halasana",
    english: "Plow Pose",
    category: "Inversion / Stretch",
    difficulty: "Intermediate",
    duration: 30,
    part: "Inversions & Relaxation",
    steps: [
      "From shoulder stand, lower legs behind head",
      "Try to touch toes to the floor",
      "Keep legs straight",
      "Support back if needed"
    ],
    breathing: [
      "Slow and steady"
    ],
    avoid: [
      "Forcing feet to floor",
      "Straining neck"
    ],
    benefits: [
      "Stretches spine",
      "Improves flexibility",
      "Calms nervous system"
    ]
  },
  {
    id: 49,
    name: "Matsyasana",
    english: "Fish Pose",
    category: "Backbend / Counterpose",
    difficulty: "Beginner",
    duration: 25,
    part: "Inversions & Relaxation",
    steps: [
      "Lie on your back",
      "Place hands under hips",
      "Lift chest upward",
      "Tilt head back, crown touching floor",
      "Keep weight on elbows"
    ],
    breathing: [
      "Deep breaths to expand chest"
    ],
    avoid: [
      "Putting weight on head",
      "Straining neck"
    ],
    benefits: [
      "Opens chest and lungs",
      "Relieves neck tension",
      "Improves posture"
    ]
  },
  {
    id: 50,
    name: "Setu Bandhasana",
    english: "Bridge Pose",
    category: "Backbend / Relaxation",
    difficulty: "Beginner",
    duration: 45,
    part: "Inversions & Relaxation",
    steps: [
      "Lie on your back",
      "Bend knees, feet hip-width apart",
      "Press feet into floor",
      "Lift hips upward",
      "Keep shoulders grounded"
    ],
    breathing: [
      "Inhale to lift",
      "Exhale slowly"
    ],
    avoid: [
      "Turning head",
      "Overarching lower back"
    ],
    benefits: [
      "Strengthens back and legs",
      "Opens chest",
      "Relieves stress"
    ]
  },
  {
    id: 51,
    name: "Pawanmuktasana",
    english: "Wind-Relieving Pose",
    category: "Relaxation / Digestive",
    difficulty: "Beginner",
    duration: 45,
    part: "Inversions & Relaxation",
    steps: [
      "Lie on your back",
      "Bring knees toward chest",
      "Hug knees with arms",
      "Gently press thighs to abdomen"
    ],
    breathing: [
      "Exhale while hugging knees",
      "Relax with each breath"
    ],
    avoid: [
      "Pulling too hard",
      "Lifting head unnecessarily"
    ],
    benefits: [
      "Improves digestion",
      "Relieves gas and bloating",
      "Relaxes lower back"
    ]
  },
  {
    id: 52,
    name: "Shavasana",
    english: "Corpse Pose",
    category: "Final Relaxation",
    difficulty: "Beginner",
    duration: 180,
    part: "Inversions & Relaxation",
    steps: [
      "Lie flat on your back",
      "Keep arms slightly away from body",
      "Let legs relax naturally",
      "Close eyes",
      "Release all tension"
    ],
    breathing: [
      "Natural, effortless breathing"
    ],
    avoid: [
      "Tension in body",
      "Moving frequently"
    ],
    benefits: [
      "Deep relaxation",
      "Reduces stress",
      "Integrates entire practice"
    ]
  }
];

const partColors = {
  "Centering & Warm-ups":    { bg: "#EBF5E8", accent: "#5A8A4A", icon: "🌿" },
  "Standing Poses":          { bg: "#E8F4F2", accent: "#3A8A7C", icon: "🏔️" },
  "Seated Poses":            { bg: "#FDF5E6", accent: "#B8860B", icon: "🧘" },
  "Core & Balance":          { bg: "#FBF0ED", accent: "#A0522D", icon: "⚡" },
  "Prone & Backbends":       { bg: "#F3EEF8", accent: "#6A5ACD", icon: "🌊" },
  "Inversions & Relaxation": { bg: "#E8F1F8", accent: "#2E6DA4", icon: "✨" }
};

const difficultyConfig = {
  "Beginner":               { color: "#5A8A4A", bg: "#EBF5E8" },
  "Beginner–Intermediate":  { color: "#B8860B", bg: "#FDF5E6" },
  "Intermediate":           { color: "#A0522D", bg: "#FBF0ED" },
  "Advanced":               { color: "#6A5ACD", bg: "#F3EEF8" }
};