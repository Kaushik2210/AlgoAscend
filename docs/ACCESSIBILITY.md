# Guest accessibility review

The December 2026 review used Windows, NVDA 2026.3.1, and Chrome 158. The reviewer operated a dedicated browser profile and checked NVDA's speech transcript for the announced controls and content.

| Guest journey | Evidence |
| --- | --- |
| Page navigation | NVDA announced Skip to content as an in-page link. Keyboard checks confirmed that activating it moved focus into the main landmark and that the roadmap, lesson, lab, workspace, tutor, and contest had distinct page titles. |
| Workspace hints and reset | NVDA read each of the three First Signal hints as it appeared. Keyboard checks confirmed that focus stayed on the final hint control and returned to Reset code after restoring the starter. |
| Lesson prediction and labs | Keyboard checks confirmed focus after submitting a prediction and after reaching the last trace step. The main Visual Lab and Graph Lab expose timeline positions as “Step 2 of …” when the slider moves. |
| Tutor | Browser checks exercised the guest lesson selection, guided response, and on-device question controls. The cancellation regression uses an idle test worker and verifies the stop announcement region and focus return. |
| Guest contests | Browser checks exercised starting and resuming a solo round, timer expiry, and opening an editorial from the upsolve view. |

The shared desktop repeatedly took focus from the review browser. The verified NVDA speech sample covers navigation and progressive hints. Speech for lesson feedback, playback, judge verdicts, the tutor, and contest expiry still needs confirmation, as do other screen reader and browser combinations. The on-device model needs a compatible WebGPU device for a full inference test.

## Repeat the NVDA checks

1. Start the app, open Chrome with NVDA running, and activate Skip to content using Tab and Enter. Move from the roadmap to a lesson and check that Chrome reports the lesson title.
2. In the lesson, choose an answer with the arrow keys and use Enter on Check prediction. Listen for the result, then verify that Tab moves to the next lesson control.
3. Open the Visual Lab or Graph Lab. Tab to Timeline, move it with the arrow keys, and check that the spoken step matches the visual step. Use Next step to reach the end and verify that keyboard focus stays there.
4. Open Find the First Signal. Switch to the plain text editor, type into Source code, restore the starter, and reveal the hints with Enter. Listen for each newly revealed hint and check that the last reveal preserves focus.
5. In any enabled workspace, run a short program and listen for the waiting message and verdict. Open a case to read its output.
6. Open AlgoMentor from the roadmap and request guided help. For an on-device question, try both cancellation and a completed response on compatible hardware.
7. Start a solo contest and verify the time display and the message on expiry. Open a challenge from the upsolve view.
