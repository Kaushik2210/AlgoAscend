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

The Windows review covers the representative journeys above. Mobile results follow below.

## Repeat the NVDA checks

1. Start the app, open Chrome with NVDA running, and activate Skip to content using Tab and Enter. Move from the roadmap to a lesson and check that Chrome reports the lesson title.
2. In the lesson, choose an answer with the arrow keys and use Enter on Check prediction. Listen for the result, then verify that Tab moves to the next lesson control.
3. Open the Visual Lab or Graph Lab. Tab to Timeline and use the arrow keys in NVDA focus mode. Check that the spoken step matches the visual step. Play the Visual Lab trace through to the final result.
4. Open Find the First Signal. Switch to the plain text editor, type into Source code, restore the starter, and reveal the hints with Enter. Listen for each newly revealed hint and check that the last reveal preserves focus.
5. In any enabled workspace, run a short program with custom input and submit a correct solution. Listen for the waiting message and verdict. Open a case and Tab to the output to hear its label and value.
6. Open AlgoMentor from the roadmap and request guided help. For an on-device question, try both cancellation and a completed response on compatible hardware.
7. Start a solo contest and focus a challenge link. When the round expires, listen for the message and press Enter on the same link to open upsolving. The contest browser test can accelerate the clock to repeat this transition.

## Android TalkBack

The mobile review used TalkBack 15.0 in Chrome 124 on an Android 15 emulator with a dedicated guest profile. Touch exploration and TalkBack's speech captions confirmed the prediction control and answer explanation, the next graph traversal step, and the tutor’s guided interview response. Browser checks with TalkBack running also exercised onboarding.

- **Judge verdict.** TalkBack announced “Waiting for the judge,” then “Judge verdict: Executed” for a live Python run with custom input. It announced “Judge verdict: Accepted” for the submission. The Run and Submit controls retained focus while the announcements played. The result detail exposed “Actual output” and displayed the expected value, `7`.
- **Solo contest expiry.** An accelerated browser clock ended an active Signal Sprint round. TalkBack announced “Time is up. Review the challenges to upsolve.” Focus stayed on the challenge link as it became a Review link, and activating it opened the unscored challenge.

The mobile roadmap previously showed the recommended lesson above the catalog while its navigation order reached the catalog first. The updated order puts the recommendation first in the mobile layout and in navigation. The regression starts at Skip to content and checks that the next Tab lands on Open lesson.

## iOS VoiceOver

VoiceOver testing is pending access to an iPhone or an equivalent remote device session. The Windows host ran WebKit with an iPhone touch profile. Those browser checks covered onboarding, lesson predictions, the Graph Lab, a live judge run, guided tutor help, contest expiry, and opening the review challenge. At 320 CSS pixels, the lesson grid and translator title previously forced horizontal page scrolling. The corrected lesson and translator routes fit at that width.

For a physical iPhone pass, open AlgoAscend in Safari with VoiceOver enabled. Swipe forward to the recommended lesson, activate a prediction, adjust the lab timeline, run a short program, open the result, request guided tutor help, and review a challenge after expiry. Check each control's spoken label and check that updates are announced without losing the current location.

TestMu AI documents a [real-device VoiceOver beta for websites](https://www.testmuai.com/support/docs/screen-reader-voiceover-real-devices-browser/). With beta access, open **Real Devices → Browser Testing** and turn on **VoiceOver** under **Advanced Settings → Device Control** before selecting an iPhone. Open the public AlgoAscend site in Safari and run the same checks. The remote session supports moving forward with **Ctrl+Alt+Right Arrow** and activating the focused item with **Ctrl+Alt+Space** on Windows. Record the device, iOS version, spoken announcements, and focus behavior. The provider's login page was reachable, but no beta-enabled session was available for this review.
