```{githubmd}
```

```{title}
Fasteners
```

```{toc}
```

# Notation

```
[Fastener type], [Drive type] Head style,
4. Material
5. Diameter
6. Thread count (TPI)
7. Length
```

1. Fastener type
2. Drive type
3. Head style
4. Material
5. Diameter
6. Thread count (TPI)
7. Length

# Terminology

* `{bm} fastener` - A mechanical device designed specifically to hold, join, couple, assemble, or maintain equilibrium of single or multiple components. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b18-12-glossary-terms-mechanical-fasteners/2020/pdf 1.1a`

  ```{note}
  This seems overly broad? It's honed in enough to exclude items like caulking guns (e.g., caulking gun is a mechanical device, but it's designed to dispense adhesive rather than to "specifically hold, join, ...") but not items like c-clamps.
  ```

* `{bm} headed fastener` - A fastener enlarged or formed at one end. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b18-12-glossary-terms-mechanical-fasteners/2020/pdf 2.1.4` An example of a header fastener that with an enlarged end is hex bolt. An example of a headed fastener that is not enlarged but formed is a J-bolt. `{ref} self`

* `{bm} headless fastener` - A fastener not enlarged at either end. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b18-12-glossary-terms-mechanical-fasteners/2020/pdf 2.1.5`. For example, a dowel pin is a headless fastener. `{ref} self`

  ```{note}
  The ASME standard is playing fast and loose with the definition of headed vs headless.
  
  * For headed, it say "enlarged or formed".
  * For headless, it simply says "not enlarged" and doesn't include "not formed".

  By this strict interpretation, a J-bolt would fit the definition of both headed fastener and headless fastener, which doesn't seem correct.

  I suspect the intent here is to simply say that "headless" means without a head, where "head" means an enlarged diameter acting as a stopper at one end and / or some shaping to support driving in the fastener (e.g., Philips head indent to allow driving in).
  ```

* `{bm} shank (whole)/(shank)_WHOLE/i` - The portion of a headed fastener that lies between the head and the extreme point end. This is how !!shank!! is defined in the ASME standard. Other standards have a different definition. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b18-12-glossary-terms-mechanical-fasteners/2020/pdf 2.2.14`

  ```{seealso}
  shank_UNTHREADED
  ```

  ```{note}
  Be careful. This is ASME's definition, but most usages of !!shank!! refer to the other definition of shank: shank_UNTHREADED.
  ```

   <!-- Disambiguation of shank bookmark found at bottom -->

* `{bm} body \/ shank (unthreaded)/(body)/i` `{bm} /(shank)_UNTHREADED/i` - The portion of a headed fastener's shank_WHOLE that's unthreaded. Some standards also refer to this area as the !!shank!!, while other standards define !!shank!! as both the entire axial portion of the fastener (including both threaded and unthreaded regions). `{ref} https://www.asme.org/codes-standards/find-codes-standards/b18-12-glossary-terms-mechanical-fasteners/2020/pdf 2.2.14` `{ref} https://www.iso.org/standard/38530.html 3.2.1 - 3.2.4` `{ref} https://boltdepot.com/Fastener-Information/Terminology`

   ```{seealso}
   shank_WHOLE
   ```

   ```{note}
   The diagrams in the referenced sections in ISO 1891 seems to suggest that !!shank!! refers purely to the unthreaded part? Although the diagrams don't explicitly show threads, it's likely that threads were omitted from the diagram?
   ```

   <!-- Disambiguation of shank bookmark found at bottom -->

* `{bm} major diameter \/ thread diameter/(major diameter|thread diameter)/i` - The diameter of a fastener's threaded portion, threads included. `{ref} https://boltdepot.com/Fastener-Information/Terminology`

  ```{note}
  According to the source: 

  > The fastener diameter is almost always the Thread Diameter (or major diameter). 
  ```

* `{bm} minor diameter \/ root diameter/(minor diameter|root diameter)/i` - The diameter of a fastener's threaded portion, threads not included. `{ref} https://boltdepot.com/Fastener-Information/Terminology`

* `{bm} body diameter` - The diameter of a fastener's body. `{ref} https://boltdepot.com/Fastener-Information/Terminology`




* `{bm} dimension/(dimensional|dimension)/i` - A numerical value expressed as an appropriate unit of measure and indicated on a drawing with lines, symbols, and notes to define geometric characteristics of an object. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} size` - A designation of magnitude. When a value is assigned to a dimension, it is referred to as the size of that dimension. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} actual size` - Measured size of a characteristic or element subject to measurement uncertainty. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} basic size` - Size from which the limits of size are derived by the application of allowances and tolerances. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} design size` - Basic size with allowance applied, from which the limits of size are derived by the application of tolerance. If there is no allowance, the design size is the same as the basic size. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

<!-- * `{bm} functional size` - Size of a functional diameter. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` -->

* `{bm} nominal size` - Designated size used for the purpose of general identification. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} size limit/(size limit|limit of size)/i` - Specified maximum or minimum size of a feature allowed.  `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} characteristic` - Quality(s), peculiarity(s), or feature(s) that is a conspicuous or prominent detail(s) of a thread.  `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} attribute` - Non-dimensional thread element(s) and characteristic(s), taken singly or in a group. Inspection/evaluation by limit gages is an attribute inspection. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} element` - Characteristic(s) of a thread. Examples include thread angles, root, crest, pitch, lead, lead angle, major diameter, minor diameter, and pitch diameter. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} feature` - A part within a whole that can be used to establish a datum (e.g., a point, axis, or plane used for reference / measurement). A feature may be a bounded plane / surface (e.g., a flat surface bounded by a circle), a cylindrical surface (sized by a diameter), a spherical surface (sized by a diameter), or two parallel planes (sized by the distance between them, thickness).

  ```{note}
  Here's the original description. It's tough to parse / understand and b may have a typo - should it instead be "single cylindrical or spherical surface, or two plane parallel surfaces"? It'd make more sense if it were. LLM says that with this revision, it matches the ASME Y14.5 definition for "feature of size".

  > Any component portion of a part that can be used as a basis for a datum. An individual feature may be a ...
  >
  > * (a) plane surface (in which case there is no consideration of feature size).
  > * (b) single cylindrical or spherical surface of two plane parallel surfaces (all of which are associated with a size dimension).

  I've tried understanding what it's talking about with a plane not having a size, but wasn't able to. It seems to be something to do "size dimension" requiring there to be opposing !!elements!!. Opposite points of a sphere/cylinder result in a diameter. Opposite parallel planes result in a thickness. But, for a bounded plane, what's the opposite point? The bounds itself may have opposites (e.g., opposite points on a circle), but the plane itself doesn't?
  ```

  `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} axis of symmetry/(rotation axis|rotational axis|axis of symmetry|axis|axial)/i` - An invisible line running through the center of a cylinder or cone, such that if you spin the cylinder / cone around it, the shape looks unchanged. For a cylinder, the axis of symmetry runs from the middle of one circle to the middle of the other circle. For a cone, the axis of symmetry runs from the apex to the middle of the circle that is the cone's base. `{ref} self`

  ```{note}
  My first attempt at defining this:
 
  > Infinite line where, given any plane encompassing that line, the plane cuts the object into two identical halves.

  LLM said this is a valid definition for both cone and cylinder. It then suggested a simplified version: 
  
  > A line where, if you pass a flat blade through the line at any angle, it will always slice the shape into two identical matching halves"

  LLM said the axis of symmetry is typically described rotationally, which is how I ended up with the final definition.
  ```

* `{bm} apex/(apex|vertex)` - Point where the slopes of the cone meet. `{ref} self`

* `{bm} apex angle/(apex angle|vertex angle)/i` - Inner angle measured at the apex across a full cross-section of a cone. `{ref} self`

* `{bm} screw thread` - A continuous projecting helical ridge, usually of uniform section on a cylindrical or conical surface. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

   `{bm-error} Did you mean screw thread?/(screwthread)/i`

* `{bm} external thread` - A screw thread formed on the outside of a cylindrical or conical surface. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} internal thread` - A screw thread formed on the inside of a cylindrical or conical surface. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} taper thread` - A screw thread projecting from a conical surface. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} straight thread` - A screw thread projecting from a cylindrical surface. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} right-hand thread/(right[\s-]?hand thread)/i` `{bm} /\b(RH)\b/` - Screw thread that is screwed in or on clockwise. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} left-hand thread/(left[\s-]?hand thread)/i` `{bm} /\b(LH)\b/` - Screw thread that is screwed in or on counter-clockwise. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} thread` - A portion of a screw thread encompassed by one full turn. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} crest` - Surface of a thread that joins the flanks of that same thread, and is farthest from the cylinder or cone from which the thread projects.  `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} root` - Surface of a thread that joins the flanks of the adjacent thread forms and is immediately adjacent to the cylinder or cones from which the thread projects. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} flank` - Surface of a thread connecting the surface farthest from the cylinder or cone from which the thread projects to the surface nearest to it. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

  ```{note}
  I tried to reword the source's definition to not be a circular definition:

  > the part of a helical thread surface that connects the crest and the root, which is theoretically a straight line in an axial plane section (see Fig. 13).
  ```

* `{bm} complete thread` - Thread whose crests and / or roots lie within size limits. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} incomplete thread` - Thread whose crests and / or roots lie outside size limits. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

  ```{note}
  The source mentions incomplete threads are a result of intersection with the cylinder, end surface, or vanish cone. It also mentions that they may appear on either end of the screw thread (e.g., runout).
  ```

* `{bm} thread profile/(thread profile|profile of thread|profile|thread form|form of thread)/i` - Outline of a complete thread in an axial plane. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

  ```{note}
  I tried to reword the source's definition to not be a circular definition:

  > the profile of a thread is its profile in an axial plane, for the length of one pitch of the complete thread.

  Recall that, by definition, a thread is a one pitch.
  ```

* `{bm} pitch/(thread pitch|pitch)/i` - The distance between corresponding points on adjacent thread forms, of a thread having uniform threads, in the same axial plane and on the same side of the axis. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` In other words, given two adjacent thread profiles that are the same, the pitch is the distance between the same point on each profile (e.g., distance between crests or distance between roots), measured as if the fastener were sliced in half from head to end and measuring tape were placed against the sliced face. `{ref} https://boltdepot.com/Fastener-Information/Measuring/TPIandPitch`

* `{bm} threads per inch/(threads[\s-]per[\s-]inch)/i` `{bm} /(TPI)/` - The reciprocal of pitch if the pitch were measured in inches. For example, a thread pitch of 1/5inches is 5 TPI. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` In practice, this is the number of crest-to-crest intervals in a fastener's threaded portion, per inch, measured as if the fastener were sliced in half from head to end and measuring tape were placed against the sliced face. For example, if a fastener has exactly 6 crests in an inch, starting from a crest and ending at a crest, it would have 5 TPI because there are 5 intervals. `{ref} https://boltdepot.com/Fastener-Information/Measuring/TPIandPitch`

* `{bm} lead` - Axial distance between two corresponding points on a helix. In other words, the lead is the distance between two points of a helix that are exactly one full revolution from each other, as measured parallel to the center line of the cylinder / cone (points projected onto the center line and measured). This distance is the axial distance traveled after one full revolution when mating an internal thread with a corresponding external thread.

  When the screw thread consists of a single helix (single-start), the lead is the same as the pitch. When the screw thread consists of more than one helix (multi-start), the lead is the pitch multiplied by the the number of starts. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` 

  ```{note}
  I've reworded this based on how I interpreted it, after going and back and forth with an LLM. Here's the original definition:

  > The axial distance between two corresponding. points on a helix. When a threaded part is rotated about its axis with respect to a fixed mating thread, the lead is the axial distance moved by the part in relation to the amount of angular rotation. On a single lead thread, the lead is equal to the pitch. On a double lead thread (double start), the lead is equal to twice the pitch. It is necessary to distinguish measurement of lead from measurement of pitch, as uniformity of pitch does not assure uniformity of lead (see Fig. 26).

  The last gives a warning about uniformity, which I'm not sure I fully understand. I tried discussing it with an LLM and it tried to describe it as a spiral staircase: Imagine a spiral staircase where every full turn rises exactly 10 feet, but ...

  * during the first half-turn, it rises 7 feet.
  * during the second half-turn, it rises only 3 feet.

  Each floor is still exactly 10 feet above the previous one, but the staircase’s slope is not uniform around the circle. That is, if you were to measure the pitch of this staircase from any individual stair, it would always be exactly 10 feet because the distortion between full turns is uniform.

  Now translate that same distortion to a screw thread. Your first half-turn would move a greater distance than the second half-turn.
  ```

* `{bm} single-start/(single[-\s]start thread|single[-\s]start)` - Screw thread with a single helix. With single-start, the lead is equal to the pitch. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` 

* `{bm} multi-start/(multi[-\s]start thread|multi[-\s]start|double[-\s]start thread|double[-\s]start|triple[-\s]start thread|triple[-\s]start|quadruple[-\s]start thread|quadruple[-\s]start)` - Screw thread with more than one helix. With multi-start, the lead is equal to the pitch multiplied by the number of helixes. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` 

  ```{note}
  The source gives a warning not to infer lead from the pitch:

  > It is necessary to distinguish measurement of lead from measurement of pitch, as uniformity of pitch does not assure uniformity of lead.

  An LLM described the this using a spiral staircase analogy. Imagine a spiral staircase where every full turn rises exactly 10 feet, but ...

  * during the first half-turn, it rises 7 feet.
  * during the second half-turn, it rises only 3 feet.

  Each floor is still exactly 10 feet above the previous one, but the staircase’s slope is not uniform around the circle. That is, if you were to measure the pitch of this staircase from any individual stair, it would always be exactly 10 feet because the distortion between full turns is uniform.

  Now translate that same distortion to a screw thread. Your first half-turn would move a greater distance than the second half-turn.
  ```

* `{bm} sharp crest/(sharp crest|crest apex)/i` - Apex formed by the intersection of the flanks of a thread when extended. Also known as crest apex. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} sharp root/(sharp root|root apex)/i` - Apex formed by the intersection of the adjacent flank of the adjacent thread when extended. Also known as root apex. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} sharp major cylinder` - An imaginary cylinder which would bound the sharp crests of an external straight thread or the sharp roots of an internal straight thread. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} sharp minor cylinder` - An imaginary cylinder which would bound the sharp roots of an external straight thread or the sharp crests of an internal straight thread. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} pitch cylinder` - An imaginary cylinder sized and located such that its surface would pass through a straight thread in such a manner as to make the widths of the thread ridge and the thread groove equal. Therefore, it is located equidistant between the sharp major cylinder and sharp minor cylinder of a given thread form. On a theoretically perfect thread, these widths are equal to half of the pitch. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} length of thread engagement/(length of thread engagement|length of engagement|thread engagement length|engagement length)` `{bm} /\b(LE)\b/i` - Axial distance over which two mating threads, each having full form at both crest and root, are designed to engage. The length of thread engagement is designated by LE. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} pitch diameter` - On a straight thread, the pitch diameter is the diameter at any point on the pitch cylinder over a length of engagement of not more than one pitch. On a taper thread, the pitch diameter at a given position on the thread axis is the diameter of the pitch cone `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

  ```{note}
  The definition is strange: "at any point on the pitch cylinder over a length of engagement of not more than one pitch".

  The pitch cylinder was defined as an imaginary cylinder, meaning it should be consistent and free of error. Any point going down the pitch cylinder would have the same diameter, and so limiting pitch diameter to a segment of the pitch cylinder <= 1 pitch doesn't make sense. Going back-and-forth with an LLM, the LLM seems to speculate that the text is stating how the pitch cylinder is constructed from the actual thread: "It means: derive a local pitch cylinder from no more than one pitch of flank geometry. Another axial location may yield a different local cylinder because the manufactured thread is imperfect. Longer engagement introduces cumulative lead and form errors". When challenged, it wasn't able to provide any definitive evidence backing this up other than the definition for "pitch diameter, functional diameter", which it says "includes cumulative lead/flank errors over a specified engagement length".

  So what does this mean? That there are multiple pitch cylinders / pitch diameters on a screw thread?
  ```

* `{bm} pitch cone` - Imaginary cone where the surface passes through a taper thread such that the axially measured widths of the thread ridge and thread groove are equal. That is, even though the thread profile is skewed because it's angled following a cone surface, the widths of the thread ridge and the widths of the thread groove as measured from a line parallel to the cone's center (measured axially) must be equal. 

  The pitch cone is is equidistant between the corresponding taper thread's sharp major cone and sharp minor cone. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` 

  ```{note}
  I've reworded this based on how I interpreted it, after going and back and forth with an LLM. Here's the original definition:

  > An imaginary cone of such apex angle and location of its vertex and axis that its surface would pass through a taper thread in such a manner as to make the axially measured widths of the thread ridge and the thread groove equal. Therefore, it is located equidistant between the sharp major and minor cones of a given thread (see Fig. 44). On a theoretically perfect taper thread, these widths are equal to half of the basic pitch.
  ```

* `{bm} thread ridge` - Continuous helical projection winding around a screw thread / thread. `{ref} self`

* `{bm} thread ridge thickness` - Distance between the flanks of a thread ridge, measured parallel to the pitch cylinder or pitch cone. For example, if the pitch cone is angled 5 degrees, the thread ridge is the distance between where the cone intersects the ridge's flanks. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

  ```{note}
  The source's definition is difficult to parse. I've reworded it based on how I interpreted it.
  ```

* `{bm} thread groove` - Continuous helical recess winding around a screw thread / thread. `{ref} self`

* `{bm} thread groove width` - Distance between the flanks between two adjacent thread ridges, measured parallel to the pitch cylinder or pitch cone. For example, if the pitch cone is angled 5 degrees, the thread ridge is the distance between where the cone intersects the ridge's flanks. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

  ```{note}
  The source's definition is difficult to parse. I've reworded it based on how I interpreted it.
  ```

* `{bm} axis of thread/(axis of thread|thread axis)/i` - Axis of the pitch cylinder or pitch cone. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} internal straight thread` - An internal thread that's also a straight thread. `{ref} self`

* `{bm} internal taper thread` - An internal thread that's also a taper thread. `{ref} self`

* `{bm} external straight thread` - An external thread that's also a straight thread. `{ref} self`

* `{bm} external taper thread` - An external thread that's also a taper thread. `{ref} self`

* `{bm} major cylinder` - An imaginary cylinder that would bound the crest of an external straight thread or the root of an internal straight thread. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} major cone` - An imaginary cone that would bound the crest of an external taper thread or the root of an internal taper thread. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols`

* `{bm} major diameter/(major diameter|thread diameter)/i` - On a straight thread, the major diameter is the diameter of the major cylinder. On a taper thread, the major diameter at a given position on the thread axis is the diameter of the major cone at that position. `{ref} https://www.asme.org/codes-standards/find-codes-standards/b1-7-screw-threads-nomenclature-definitions-letter-symbols` The major diameter is commonly also referred to as the thread diameter. When a threaded fastener's diameter is referenced, it's almost always the major diameter. `{ref} https://boltdepot.com/Fastener-Information/Terminology`

* `{bm} minor diameter \/ root diameter/(minor diameter|root diameter)/i` - The diameter of a fastener's threaded portion, threads not included. `{ref} https://boltdepot.com/Fastener-Information/Terminology`




* `{bm} head` - The enlarged shape on one end of a fastener, always dimensionally larger than the nominal fastener diameter. For example, a hex head is a head style shaped like a hexagon. `{ref} https://boltdepot.com/Fastener-Information/Terminology` `{ref} https://www.asme.org/codes-standards/find-codes-standards/b18-12-glossary-terms-mechanical-fasteners/2020/pdf 2.2.10`

* `{bm} hex head/(hexagon head|hex head)` - A type of headed fastener head that is !!hexagon!! shaped. `{ref} https://boltdepot.com/Fastener-Information/Printable-Tools/Printable-Fastener-Tools.pdf - Head Styles`. The !!hexagon!! head may have a built-in washer face, collar, or flange connecting to the shank_WHOLE. `{ref} https://www.iso.org/standard/38530.html 3.1.1 - 3.1.4`


`{bm-error} Add either _WHOLE, _BODY, or wrap in !!/(shank)/i`

`{bm-error} Add the type of diameter (e.g., major diameter, minor diameter, body diameter), or wrap in !!. In most cases, a fastener reference to diameter refers to the major diameter./(diameter)/i`

`{bm-ignore} !!([\w\-'\s]+?)!!/i`

`{bm-error} Missing topic reference/(_TOPIC)/i`


https://boltdepot.com/Fastener-Information  https://boltdepot.com/Fastener-Information/Printable-Tools/Printable-Fastener-Tools.pdf - Bolt Depot Fastener Tools

https://ntrs.nasa.gov/api/citations/19900009424/downloads/19900009424.pdf - NASA Fastener Design Manual

https://www.bossard.com/ch-en/knowledge-hub/resources/technical-information/ - Bossard Technical Information on Fastening Technology