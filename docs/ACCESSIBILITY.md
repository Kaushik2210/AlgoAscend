# Guest accessibility review

The December 2026 review used Windows, NVDA 2026.3.1, and Chrome 158 in a dedicated guest profile. The reviewer navigated by keyboard and checked NVDA's speech transcript. The review used the public site and a local build to retest changes before deployment.

| Guest journey | Evidence |
| --- | --- |
| Page navigation | NVDA announced Skip to content as an in-page link. Keyboard checks confirmed that activating it moved focus into the main landmark and that the roadmap, lesson, lab, workspace, tutor, and contest had distinct page titles. |
| Workspace hints and reset | NVDA read each of the three First Signal hints as it appeared. Keyboard checks confirmed that focus stayed on the final hint control and returned to Reset code after restoring the starter. |
| Lesson predictions | NVDA read the selected answer and the retry message. It then read the explanation after the correct answer, including the result of adding −4 and 7. |
| Worked lesson trace | The binary representation example initially repeated each step three times. After the fix, NVDA spoke the position, worked state, and explanation once for a single step. |
| Visual Labs | NVDA read the timeline position and binary-search comparison as the slider moved and spoke the final result after autoplay. It read the traversal action in the Graph Lab and the updated timeline position in the Graph, Data Structure, Tree, Index, and Computation Labs. |
| Judge results | NVDA read the waiting message, the executed verdict from a custom Python run, and the accepted submission verdict. It read “Expected output” and “Actual output” with their values in a controlled wrong-answer case. A live C compilation error confirmed that NVDA spoke the named compiler diagnostic. |
| Guest tutor | NVDA read the guided interview response, the on-device question label, preparation and cancellation messages, and a real WebGPU-generated response. Cancellation returned focus to Ask on-device AI. After grounding the prompt in authored hints, a repeat binary-search question produced a complete spoken explanation of why a matching midpoint can still require searching left. |
| Guest contest expiry | An accelerated browser clock triggered an active Signal Sprint round to expire. NVDA announced “Time is up.” After the fix, the focused challenge became a Review link and Enter opened upsolving. |

The manual review covers these representative guest journeys with NVDA and Chrome on Windows. Other screen readers, browsers, and all individual curriculum entries are outside the tested sample.

## Repeat the NVDA checks

1. Start the app, open Chrome with NVDA running, and activate Skip to content using Tab and Enter. Move from the roadmap to a lesson and check that Chrome reports the lesson title.
2. In the lesson, choose an answer with the arrow keys and use Enter on Check prediction. Listen for the result, then verify that Tab moves to the next lesson control.
3. Open the Visual Lab or Graph Lab. Tab to Timeline and use the arrow keys in NVDA focus mode. Check that the spoken step matches the visual step. Play the Visual Lab trace through to the final result.
4. Open Find the First Signal. Switch to the plain text editor, type into Source code, restore the starter, and reveal the hints with Enter. Listen for each newly revealed hint and check that the last reveal preserves focus.
5. In any enabled workspace, run a short program with custom input and submit a correct solution. Listen for the waiting message and verdict. Open a case and Tab to the output to hear its label and value.
6. Open AlgoMentor from the roadmap and request guided help. For an on-device question, try both cancellation and a completed response on compatible hardware.
7. Start a solo contest and focus a challenge link. When the round expires, listen for the message and press Enter on the same link to open upsolving. The contest browser test can accelerate the clock to repeat this transition.
