```{githubmd}
```

```{title}
Power Tools
```

```{toc}
```

# Circular Saw

A circular saw is a hand-held tool that cuts through material by spinning a blade_CS mounted to its arbor.  At least one hand is used to control the saw, pushing / moving it as it cuts through the material.

![Circular saw](circular_saw.drawio.svg)

The diagram above is for is SKIL's Circular Saw model 5280-01. Most consumer-grade circular saws are structured similarly. 

* blade_CS - A !!disc!! that mounts onto a circular saw, for cutting into material.
* safety release - A button that, when held down, allows the trigger to be engaged.
* trigger - A trigger that, when held down, spins the blade_CS.
* auxiliary handle - An additional handle that can be used to further control the saw. The user's primary hand wraps around the handle with the trigger, and their secondary hand can optionally hold the auxiliary handle.
* upper guard - A guard sheathing the top half of the blade_CS. The upper guard is fixed in place.
* lower guard - A guard sheathing the bottom half of the blade_CS. The lower guard slides into the cavity of the upper guard, either by pushing against the material as the saw moves forward or by pulling back the lower guard lift lever.
* base plate - Flat surface that the circular saw sits in. The base plate rests on top of the material as it slides over it and cuts.
* bevel adjustment_CS - A nut within a curved slot, used to adjust the base plate's angle. The blade_CS doesn't change angle along with the base plate, meaning that the blade_CS's angle is relative to the base plate when it rests on top of the material being cut.
* depth adjustment_CS - A lever and a curve slot, used to adjust how far down the blade_CS protrudes below the base plate. The blade_CS protrudes further down as the base plate is lifted further up, giving deeper cuts.
* blade_CS wrench - A wrench for loosening and tightening the bolt holding the blade_CS onto the arbor. For some brands, this is an allen key rather than a wrench.

To cut, first hold down the safety lock and then hold down the trigger. The blade_CS will spin as long as the trigger is held down. Push the blade_CS into the material being cut, resting the base plate on top of the material. `{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p12-p16` `{ref} self`

## Bevel Adjustment

To adjust the cut angle, ...

1. loosen the nut on the bevel adjustment_CS.
2. tilt the base plate is to the desired angle.
3. tighten the nut on the bevel adjustment_CS.

The bevel adjustment_CS's curved slot is marked with common angle offsets. For example, moving to the 0 degree mark means the blade_CS is perpendicular to the base plate (90 degrees). Similarly, moving to the 15 degree mark means the the blade_CS is at 75 degree angle to the base plate.

The base plate typically has markings showing where the kerf will hit at various common angles. On the SKIL model 5280-01's base plate, there are notches marking ...

* the center of the kerf at a bevel adjustment_CS of 0 degrees.
* the center of the kerf at a bevel adjustment_CS of 45 degrees.

```{note}
Angles between 0 and 45 will have the kerf somewhere in between the two markings. Angles past 45 will have the kerf somewhere past the 45 marking. Potential ways of determining where the kerf will hit:

* For circular saws that have a laser (including SKIL's model 5280-01), the laser will show where the center of the kerf will hit.
* For circular saws that don't have a laser, a test cut can show where the kerf will hit. Take a piece of scrap wood and mark where the 0 degree center is, do a minor cut at that point, then measure the distance between the center of the cut and the mark.
```

![Circular saw bevel adjustment](circular_saw_bevel_adjustment.svg)

The true angle of the base plate may become offset from the markings on the bevel adjustment_CS's curved slot. For example, when the bevel adjustment_CS is set to 0 degree mark, it may be that the actual angle between the blade_CS and the bevel_CS is 85 degrees instead of 90 degrees. There's typically a mechanism to correct this drift. For example, on SKIL's model 5280-01, locate the tab on the opposite side of the curved slot and bend it so that it rests against the base plate at exactly 90 degrees

```{note}
When adjusting, use something like a speed square to determine the true 90 degree angle between blade_CS and base plate.
```

![Circular saw bevel adjustment tuning](circular_saw_bevel_adjustment_tuning.svg)

`{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p16-p17`  `{ref} self`

## Depth Adjustment

To adjust the cut depth, ...

1. pull up on depth adjustment_CS's lever (loosens).
2. pull the saw up / down relative to the base plate as desired.
3. pull down on the depth adjustment_CS's lever (tightens).

The depth adjustment_CS's curved slot is marked with common depth offsets. At least on the SKIL model 5280-01, each marking is around 1 tooth deeper than the actual depth marked. For example, the "3/4 PLY" marking is for 3/4 inch boards (e.g., 3/4 inch plywood), but protrudes the blade_CS 3/4 inch + roughly 1 tooth depth.

Adding an additional 1 tooth worth of depth helps to minimize splintering.

![Circular saw depth adjustment](circular_saw_depth_adjustment.svg)

`{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p16`

## Swapping Blades

To swap blades_CS, ...

1. holding down the arbor lock with, loosen the nut against the arbor flange nut's tightening / loosening tool.
2. remove the nut, arbor flange, and blade_CS.
3. insert replacement blade_CS.
4. re-insert arbor flange (beveled side outward).
5. holding down the arbor lock, re-insert nut and tighten with fingers until seated.
6. holding down the arbor lock, use the nut's tightening / loosening tool to further tighten by an additional 45 degrees (1/8 turn).

These steps are specifically for the SKIL model 5280-01. Most consumer-grade circular saws work similarly. For example the 5280-01, the nut loosening / tightening tool is a wrench stored just on the base plate, just below the depth adjustment_CS's lever. On other saws, the tool might be an allen key stored on the side of the saw.

The step mentioning the addition 45 degree tightening is specific to the 5280-01, and may or may not be applicable to other circular saws. The 5280-01's manual specifically mentions a "vari-torque clutch" mechanism to reduce kickback, warning against overtightening:

> This clutching action is provided by the friction of the OUTER WASHER against the BLADE and permits the blade shaft to turn when the blade encounters excessive resistance. When the BLADE STUD is properly tightened (as described in No. 5 of Attaching The Blade), the blade will slip when it encounters excessive resistance, thus reducing saw’s tendency to KICKBACK.
> One setting may not be sufficient for cutting all materials. If excessive blade slippage occurs, tighten the blade stud a fraction of a turn more (less than 1/8 turn). OVERTIGHTENING THE BLADE STUD NULLIFIES THE EFFECTIVENESS OF THE CLUTCH.

```{note}
Several steps above mention holding down the arbor lock. The arbor lock must be held down while loosening / tightening the nut, otherwise turning the nut will rotate the blade_CS rather than the nut.
```

![Circular saw mounting](circular_saw_mounting.drawio.svg)

`{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p14-p16`

## Cutting Guides

There are several ways of guiding a circular saw to get straight cuts:

For narrow strips, most base plate's come with a slot at the front for a rip fence. A rip fence is a piece of metal that mounts to the base plate and guides the saw by riding along a straight edge. For example, a rip fence can be used to cut a 6in wide 8ft long strip out of a standard 4ft x 8ft piece of plywood.

For wider strips, a rip fence typically won't extend out far enough. Wider strips can instead be guided by clamping a straight piece of wood to the piece, called a rip board guide. The base plate's edge rides along the edge of the rip board guide as it cuts, keeping the cut straight.

![Circular saw guides](circular_saw_guides.svg)

`{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p21`

Alternatively, a more intuitive rip board guide can be made using two narrow strips. For example, use a rip fence to cut two strips from a 4ft x 8ft sheet of plywood: 12in wide strip and a 1in wide strip. Glue or fasten the narrower strip onto the wider strip, end-to-end, centered on the ends. Then, ...

1. ride the circular saw against one edge of the narrow board, cutting the wider board.
2. from the same end, ride the circular saw gainst the other edge of the narrow board, cutting the other side of the wider board.

Each edge should be the exact distance from the base plate's respective edge to the blade_CS, meaning there's no need to do any calculations about where the blade_CS hits vs where the guide touches. The only adjustment that may be needed is a slight nudge to account for the blade's kerf (e.g., move back 1/8th of an inch). `{ref} https://www.youtube.com/watch?v=9an9cAFHdXA` `{ref} https://www.youtube.com/watch?v=BaRBkfCoww8` `{ref} https://www.wwgoa.com/post/shop-made-circular-saw-guide-cheap-easy-and-awesome` `{ref} https://www.woodsmith.com/article/multipurpose-plywood-jig/` `{ref} self`

![Circular saw rip board guide from two pieces of wood - example - source: https://www.woodsmith.com/article/multipurpose-plywood-jig/](circular_saw_guide_from_two_pieces_example.png)

In addition to make guide rip board guides, there are professional tools available that can act as both a guide and a straight track that a circular saw can ride in (e.g., KREG Accu-Cut and KREG Straight Edge Guide XL). `{ref} https://www.kregtool.com/shop/cutting/circular-saw-cutting/straight-edge-guide-xl/KMA4700.html` `{ref} https://www.kregtool.com/shop/cutting/circular-saw-cutting/adaptive-cutting-system-accu-cut/ACCU-CUT.html`

## Plunge Cuts

In most cases, the blade_CS enters the material by pushing forward from the outer edge into the material. When the cut can't happen from an outer edge, it is possible to perform a plunge cut:

1. Hold the saw over the cut line, tipping it forward such that front end of the base plate touches the material.
2. Pull back the lower guard lift lever to unsheath the blade_CS.
3. Start the saw and slowly lower the back of the base plate, plunging it down into the material.

Once the base plate sits flush on top of the material, push forward as required to complete the cut.

![Circular saw plunge cut](circular_saw_plunge_cut.svg)

`{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p20`

## Maintenance

Unless it's brushless, a circular saw will eventually need carbon brush replacements. The black block on the carbon brush is carbon, and is intended to wear down as the tool gets used. It should be replaced when it's roughly half of its original length. If it reduces further down, it will eventually lead to motor problems (e.g., difficulty starting, reduced or fluctuating power, sparking through vents).  `https://www.partsformachines.com/blog/carbon-brushes-when-to-change-them-and-how-to-match-a-set`

On the SKIL 5280-01, the carbon brushes are located on the outer end of housing.

![Circular saw parts](circular_saw_parts.svg)

`{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p20` `{ref} https://www.skil.com/cdn/shop/files/5280-01_SKIL_CIRCULAR-SAW_VERSION-A.pdf?v=14635668893968391755`

```{note}
The manual for SKIL 5280-01 looks like it just lists general purpose tool maintenance advice. It has a section on gear lubrication, carbon brush replacements, bearings, cleaning, and blade_CS care. However, the [parts diagram](https://www.skil.com/cdn/shop/files/5280-01_SKIL_CIRCULAR-SAW_VERSION-A.pdf?v=14635668893968391755) doesn't list any bearings or gears. All it shows is where the carbon brushes go.
```

# Terminology

* `{bm} circular saw` - A hand-held tool that cuts through material by spinning a blade_CS mounted to its arbor. At least one hand is used to control the saw, pushing it as it cuts through the material. `{ref} https://en.wikipedia.org/w/index.php?title=Circular_saw&oldid=1381143804`

* `{bm} circular saw blade` `{bm} /(blades?|discs?)_CS/i` - A !!disc!! that mounts onto a circular saw, for cutting into material. `{self}`

* `{bm} arbor` `{bm} /(shaft)_CS/i` - A !!shaft!! which something that rotates mounts to (e.g., a circular saw blade).

  For a circular saw, a blade_CS is typically mounted onto an arbor in between an inner washer and an arbor flange, then secured into place using a nut or a bolt. For a angle grinder, a threaded arbor and arbor flange are used to secure instead of a bolt. `{ref} https://circularsawblade.net/arbor` `{bm} https://en.wiktionary.org/w/index.php?title=arbor&oldid=95921568` `{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p14` `{ref} self`

* `{bm} arbor flange/(arbor flange|outer washer)/i` - Outer collar securing a !!disc!! onto an arbor. Depending on the tool, the collar hole may be threaded. For example, a circular saw's arbor flange typically isn't threaded, while a angle grinder's arbor flange is. `{ref} self` `{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p14`

* `{bm} arbor hole` - Hole in the center of a !!disc!! (e.g., circular saw blade), used to mount that !!disc!! onto an arbor. `{ref} https://encyclopedia2.thefreedictionary.com/arbor+hole`

* `{bm} arbor lock/(arbor lock|spindle lock|lock button)/i` - On power tools that rotate a mounted appendage (e.g., circular saw blade), a lock button stops an arbor from spinning such that a appendage can be mounted or unmounted. `{ref} self`

* `{bm} guard` - On power tools that rotate a !!disc!! for sawing or grinding, a guard is a cover over some or all of a spinning !!disc's!! rim. The purpose of a guard is to protect the user. `{ref} self`

* `{bm} upper guard` - On a circular saw, the upper guard covers the top portion of the blade_CS's rim. `{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p14` `{ref} self`

* `{bm} lower guard` - On a circular saw, the lower guard covers the bottom portion of the blade_CS's rim. The guard is can be slid out of the way, but it's perpetually being pushed closed by a spring. As the blade_CS moves into the material, the lower cover opens as it pushes against the material being cut into and the spring contracts. Once the blade_CS has cleared the material, the spring expands again pushing the lower guard closed. `{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p14` `{ref} self`

* `{bm} lower guard lift lever` `{bm} /(lift lever)_CS/i` - On a circular saw, the lower guard may have a lever attached to lift it back.  `{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p12` `{ref} self`

* `{bm} base plate` `{bm} /(foot|shoe)_CS/i` - On a circular saw, the base plate is a flat surface that the saw sits in. The lower portion of the blade_CS protrudes out of the bottom of the base plate.

  The base plate keeps the saw steady as it slides on top of the material being cut. On most circular saws, the base plate moves in to ways:
  
  * Tilted on the horizontal axis to control the angle of the cut (e.g., blade_CS cuts in at 90 degrees against to the surface vs 45 degrees against the surface).
  * Shifted on the vertical axis to control the cutting depth (e.g., lowering the base plate 2cm means there's 2cm less of the blade_CS is protruding out of the bottom plate). `{ref} https://www.skil.com/cdn/shop/files/5280-01_Manual.pdf?v=12958488535466198182 p16-p18` `{ref} self`

* `{bm} bevel adjustment/(bevel adjustment)_CS/i` - A nut / lever within a curved slot, used to adjust the base plate's angle.

* `{bm} depth adjustment/(depth adjustment)_CS/i` - A nut / lever within a curve slot, used to adjust how far down the blade_CS protrudes below the base plate.

* `{bm} carbon brush` - A sliding electrical contact between stationary and rotating parts. Carbon brushes are used when attaching a wire isn't feasible. For example, a carbon brush maintains contact between the parts by sliding as the rotating part spins, whereas a fixed wire would twist and eventually break. `{ref} https://www.mersen.com/en/products/carbon-brushes-range` `{ref} https://www.repcoinc.com/about/blog/what-is-a-carbon-brush-bd.html`

  `{bm-error} Did you mean carbon brush? If not, wrap in !!/(brush)/i`

* `{bm} grain` - Direction in which the fibers of the wood are running. `{ref} https://lod.nal.usda.gov/nalt/en/page/40119?clang=en` Broadly, the fibers follow the direction of outward growth. For example, if the trunk goes straight up, so will the grain. If the trunk wobbles, the grain matches that wobble. If a branch dips down and then back up in a V shape, the grain matches that shape.

  Wood has more strength along the grain than across it. For example, the grain of the 2x4 runs end-to-end length-wise. It's tougher to snap that 2x4 in half than it is to tear it from one of its length-wise ends. The fibers are elongated, and so the end-to-end grain means more protection against snapping in half. `{ref} https://www.popularwoodworking.com/article/the_way_wood_works` `{ref} spec`

* `{bm} rip cut` - Cutting a piece of lumber in the same direction as the grain. `{ref} https://sawsonskates.com/workshop-words-rip-cut-vs-cross-cut/`

  ```{note}
  Most rectangular pieces of lumber are structured such that the grain runs up one of the ends.
  ```

* `{bm} cross cut` - Cutting a piece of lumber perpendicular to the grain.  `{ref} https://sawsonskates.com/workshop-words-rip-cut-vs-cross-cut/`

  ```{note}
  Most rectangular pieces of lumber are structured such that the grain runs up one of the ends.
  ```

`{bm-error} Did you mean to add _CS here? If not, wrap in !!/(shaft)/i`

`{bm-error} Did you mean to add _CS here? If not, wrap in !!/(foot|shoe)/i`

`{bm-error} Did you mean to add _CS here? If not, wrap in !!/(lift lever)/i`

`{bm-error} Did you mean to add _CS here? If not, wrap in !!/(blades?|discs?)/i`

`{bm-error} Did you mean to add _CS here? If not, wrap in !!/(bevel adjustment)/i`
`{bm-error} Did you add _CS to the wrong word? If not, wrap in !!/(bevel_CS adjustment)/i`
`{bm-error} Did you add _CS to the wrong word? If not, wrap in !!/(bevel_CS adjustment_CS)/i`

`{bm-error} Did you mean to add _CS here? If not, wrap in !!/(depth adjustment)/i`
`{bm-error} Did you add _CS to the wrong word? If not, wrap in !!/(depth_CS adjustment)/i`
`{bm-error} Did you add _CS to the wrong word? If not, wrap in !!/(depth_CS adjustment_CS)/i`

`{bm-ignore} !!([\w\-'\s]+?)!!/i`

`{bm-error} Missing topic reference/(_TOPIC)/i`