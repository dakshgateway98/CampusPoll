package com.example.QuickVote.dto;

import java.util.List;

public class SurveyQuestionsDTO {
    private List<QuestionViewDTO> questions;

    public List<QuestionViewDTO> getQuestions() {
        return questions;
    }

    public void setQuestions(List<QuestionViewDTO> questions) {
        this.questions = questions;
    }
}
